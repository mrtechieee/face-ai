"use client";

import React, { useRef, useState, useEffect, useCallback } from 'react';
import Webcam from 'react-webcam';
import * as faceapi from 'face-api.js';
import { useDropzone } from 'react-dropzone';
import { Button } from '../ui/button';
import { Camera, Upload, Image as ImageIcon, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface CameraCaptureProps {
    onCapture: (imageSrc: string, detection: any) => void;
    isModelLoaded: boolean;
}

const CameraCapture: React.FC<CameraCaptureProps> = ({ onCapture, isModelLoaded }) => {
    const [mode, setMode] = useState<'camera' | 'upload'>('camera');
    const webcamRef = useRef<Webcam>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [isDetecting, setIsDetecting] = useState(false);
    const [detection, setDetection] = useState<any>(null);

    // Upload state
    const [uploadedImage, setUploadedImage] = useState<string | null>(null);
    const imageRef = useRef<HTMLImageElement>(null);

    const videoConstraints = {
        width: 720,
        height: 540,
        facingMode: "user"
    };

    // --- Drozone Config ---
    const onDrop = useCallback((acceptedFiles: File[]) => {
        const file = acceptedFiles[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = () => {
                setUploadedImage(reader.result as string);
                setDetection(null); // Reset prev detection
            };
            reader.readAsDataURL(file);
        }
    }, []);

    const { getRootProps, getInputProps, isDragActive } = useDropzone({
        onDrop,
        accept: { 'image/*': [] },
        maxFiles: 1
    });

    // --- Detection Logic for Camera ---
    const runCameraDetection = useCallback(async () => {
        if (!isModelLoaded || mode !== 'camera' || !webcamRef.current || !webcamRef.current.video || !canvasRef.current) return;

        const video = webcamRef.current.video;
        if (video.readyState !== 4) return;

        const displaySize = { width: video.videoWidth, height: video.videoHeight };
        faceapi.matchDimensions(canvasRef.current, displaySize);

        const detections = await faceapi.detectAllFaces(video, new faceapi.TinyFaceDetectorOptions())
            .withFaceLandmarks()
            .withFaceExpressions()
            .withAgeAndGender();

        const resizedDetections = faceapi.resizeResults(detections, displaySize);

        const ctx = canvasRef.current.getContext('2d');
        if (ctx) {
            ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
            faceapi.draw.drawDetections(canvasRef.current, resizedDetections);
        }

        if (resizedDetections.length > 0) {
            setDetection(resizedDetections[0]);
        } else {
            setDetection(null);
        }
    }, [isModelLoaded, mode]);

    // --- Detection Logic for Uploaded Image ---
    const runImageDetection = useCallback(async () => {
        if (!isModelLoaded || !imageRef.current || !canvasRef.current) return;

        const image = imageRef.current;
        const displaySize = { width: image.width, height: image.height };

        // Resize canvas to match image
        faceapi.matchDimensions(canvasRef.current, displaySize);

        const detections = await faceapi.detectAllFaces(image, new faceapi.TinyFaceDetectorOptions())
            .withFaceLandmarks()
            .withFaceExpressions()
            .withAgeAndGender();

        const resizedDetections = faceapi.resizeResults(detections, displaySize);

        const ctx = canvasRef.current.getContext('2d');
        if (ctx) {
            ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
            faceapi.draw.drawDetections(canvasRef.current, resizedDetections);
        }

        if (resizedDetections.length > 0) {
            setDetection(resizedDetections[0]);
        } else {
            setDetection(null);
        }

    }, [isModelLoaded, uploadedImage]);


    // Camera Loop
    useEffect(() => {
        let interval: NodeJS.Timeout;
        if (isModelLoaded && mode === 'camera') {
            interval = setInterval(runCameraDetection, 500);
        }
        return () => clearInterval(interval);
    }, [isModelLoaded, runCameraDetection, mode]);

    // Image Trigger
    useEffect(() => {
        if (mode === 'upload' && uploadedImage) {
            // Give image time to load in DOM
            setTimeout(runImageDetection, 500);
        }
    }, [uploadedImage, runImageDetection, mode]);


    const handleFinalCapture = () => {
        if (mode === 'camera' && webcamRef.current && detection) {
            const imageSrc = webcamRef.current.getScreenshot();
            if (imageSrc) onCapture(imageSrc, detection);
        } else if (mode === 'upload' && uploadedImage && detection) {
            onCapture(uploadedImage, detection);
        }
    };

    return (
        <div className="flex flex-col items-center gap-6 w-full max-w-4xl mx-auto">
            {/* Mode Switcher */}
            <div className="flex p-1 bg-slate-800 rounded-full border border-slate-700">
                <button
                    onClick={() => setMode('camera')}
                    className={`px-6 py-2 rounded-full flex items-center gap-2 transition-all ${mode === 'camera' ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-400 hover:text-white'
                        }`}
                >
                    <Camera size={18} /> Camera
                </button>
                <button
                    onClick={() => setMode('upload')}
                    className={`px-6 py-2 rounded-full flex items-center gap-2 transition-all ${mode === 'upload' ? 'bg-pink-600 text-white shadow-lg' : 'text-slate-400 hover:text-white'
                        }`}
                >
                    <Upload size={18} /> Upload
                </button>
            </div>

            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white/10 w-full max-w-2xl aspect-[4/3] bg-black">
                {!isModelLoaded && (
                    <div className="absolute inset-0 flex items-center justify-center text-white z-20 bg-black/80 backdrop-blur-sm">
                        <div className="flex flex-col items-center">
                            <div className="w-8 h-8 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin mb-2" />
                            <p>Loading AI Models...</p>
                        </div>
                    </div>
                )}

                {mode === 'camera' ? (
                    <>
                        <Webcam
                            audio={false}
                            ref={webcamRef}
                            screenshotFormat="image/jpeg"
                            videoConstraints={videoConstraints}
                            className="absolute inset-0 w-full h-full object-cover"
                        />
                        {/* Overlay scanning effect */}
                        {detection && (
                            <motion.div
                                className="absolute inset-0 border-4 border-green-400/50 z-10 pointer-events-none"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1, boxShadow: "inset 0 0 20px 0px rgba(74, 222, 128, 0.5)" }}
                                transition={{ duration: 0.5 }}
                            />
                        )}
                    </>
                ) : (
                    <div className="w-full h-full relative bg-slate-900 flex flex-col items-center justify-center text-slate-400">
                        {uploadedImage ? (
                            <div className="relative w-full h-full">
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                    ref={imageRef}
                                    src={uploadedImage}
                                    alt="Uploaded"
                                    className="w-full h-full object-contain"
                                    onLoad={runImageDetection}
                                />
                                <button
                                    onClick={() => { setUploadedImage(null); setDetection(null); }}
                                    className="absolute top-4 right-4 p-2 bg-black/50 text-white rounded-full hover:bg-black/70 transition"
                                >
                                    <X size={20} />
                                </button>
                            </div>
                        ) : (
                            <div {...getRootProps()} className={`w-full h-full flex flex-col items-center justify-center border-2 border-dashed border-slate-700 hover:border-indigo-500 transition-colors cursor-pointer ${isDragActive ? 'bg-slate-800' : ''}`}>
                                <input {...getInputProps()} />
                                <div className="w-20 h-20 bg-slate-800 rounded-full flex items-center justify-center mb-4">
                                    <ImageIcon size={40} className="text-slate-500" />
                                </div>
                                <p className="text-lg font-medium text-slate-300">Drag & drop an image here</p>
                                <p className="text-sm mt-2 text-slate-500">or click to select file</p>
                            </div>
                        )}
                    </div>
                )}

                <canvas
                    ref={canvasRef}
                    className="absolute inset-0 w-full h-full pointer-events-none z-10"
                />
            </div>

            <div className="flex gap-4">
                <Button
                    onClick={handleFinalCapture}
                    disabled={!detection}
                    size="lg"
                    className={`px-12 py-6 text-xl rounded-full transition-all ${detection
                        ? 'bg-gradient-to-r from-green-400 to-emerald-600 hover:scale-105 shadow-[0_0_20px_rgba(74,222,128,0.5)]'
                        : 'bg-slate-700 cursor-not-allowed opacity-50'
                        }`}
                >
                    {detection ? "✨ Analyze Vibe! ✨" : "Waiting for face..."}
                </Button>
            </div>
        </div>
    );
};

export default CameraCapture;
