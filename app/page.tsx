"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import CameraCapture from "@/components/features/CameraCapture";
import ResultCard from "@/components/features/ResultCard";
import { useFaceApi } from "@/hooks/useFaceApi";
import { analyzeFace, FunAnalysisResult } from "@/lib/face-analysis";
import { Features } from "@/components/sections/Features";
import { About } from "@/components/sections/About";
import { Button } from "@/components/ui/button";

import { useSoundEffects } from "@/hooks/useSoundEffects";

export default function Home() {
    const isModelsLoaded = useFaceApi();
    const [step, setStep] = useState<"intro" | "camera" | "analyzing" | "result">("intro");
    const [imageSrc, setImageSrc] = useState<string | null>(null);
    const [result, setResult] = useState<FunAnalysisResult | null>(null);
    const { playSound } = useSoundEffects();

    const handleCapture = useCallback((image: string, detection: any) => {
        setImageSrc(image);
        setStep("analyzing");
        playSound('analyze');

        // Simulate thinking time for effect
        setTimeout(() => {
            const analysis = analyzeFace(detection);
            setResult(analysis);
            setStep("result");
            playSound('success');
        }, 2000);
    }, [playSound]);

    const handleReset = () => {
        setImageSrc(null);
        setResult(null);
        setStep("camera");
    };

    return (
        <main className="min-h-screen bg-[#020617] text-white overflow-hidden relative selection:bg-cyan-500/30 font-sans">
            {/* Dynamic Background */}
            <div className="fixed inset-0 z-0">
                <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-indigo-600/20 rounded-full blur-[120px] animate-blob" />
                <div className="absolute top-[20%] right-[-10%] w-[40%] h-[40%] bg-purple-600/20 rounded-full blur-[120px] animate-blob animation-delay-2000" />
                <div className="absolute bottom-[-10%] left-[20%] w-[50%] h-[50%] bg-cyan-600/20 rounded-full blur-[120px] animate-blob animation-delay-4000" />
                <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-[0.03]" />
            </div>

            <div className="container mx-auto px-4 py-8 relative z-10 flex flex-col items-center min-h-screen">
                {/* Navbar / Header */}
                <nav className="w-full max-w-5xl flex justify-between items-center mb-16 pt-4">
                    <div className="flex items-center gap-2">
                        <div className="w-10 h-10 bg-gradient-to-tr from-cyan-400 to-purple-500 rounded-xl flex items-center justify-center font-bold text-xl shadow-lg shadow-cyan-500/20">
                            AI
                        </div>
                        <span className="text-2xl font-bold tracking-tight">Face AI</span>
                    </div>
                    <div className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-400">
                        <button onClick={() => document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })} className="hover:text-white transition-colors cursor-pointer">Features</button>
                        <button onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })} className="hover:text-white transition-colors cursor-pointer">About</button>

                    </div>
                </nav>

                {/* Hero Section */}
                <header className="mb-12 text-center max-w-3xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-6 backdrop-blur-md">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
                            </span>
                            <span className="text-xs font-medium tracking-wider uppercase text-cyan-300">
                                Next Gen Face Analysis
                            </span>
                        </div>

                        <h1 className="text-6xl md:text-8xl font-black mb-6 tracking-tight leading flex flex-col items-center">
                            <span className="bg-clip-text text-transparent bg-gradient-to-b from-white to-white/50">
                                FACE
                            </span>
                            <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-purple-400 to-indigo-400 animate-pulse">
                                AI
                            </span>
                        </h1>

                        <p className="text-slate-400 text-lg md:text-xl mb-8 max-w-2xl mx-auto leading-relaxed">
                            Unlock the secrets of your features with AI-powered analysis.
                            Discover your vibe, age, gender, and unique charm.
                        </p>

                        {/* Designer Credit */}
                        <motion.div
                            className="inline-block"
                            whileHover={{ scale: 1.05 }}
                        >
                            <div className="bg-gradient-to-r from-slate-900 to-slate-800 p-[1px] rounded-full">
                                <div className="bg-[#020617] px-6 py-2 rounded-full flex items-center gap-2">
                                    <span className="text-slate-500 text-xs uppercase tracking-widest font-semibold">Designed & Developed by</span>
                                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400 font-bold">
                                        Prashant Kumar
                                    </span>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                </header>

                {/* Main Interaction Area */}
                <div className="w-full max-w-5xl mx-auto min-h-[600px] flex items-center justify-center relative">
                    {/* Glass Decoration */}
                    <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent rounded-3xl border border-white/10 backdrop-blur-[2px] -z-10" />

                    <div className="p-4 md:p-8 w-full">
                        <AnimatePresence mode="wait">
                            {step === "intro" && (
                                <motion.div
                                    key="intro"
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.9 }}
                                    className="flex flex-col items-center justify-center py-20"
                                >
                                    <div className="relative mb-12 group cursor-pointer" onClick={() => setStep("camera")}>
                                        <div className="absolute -inset-4 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-full blur opacity-20 group-hover:opacity-40 transition duration-500 animate-pulse" />
                                        <div className="relative w-40 h-40 bg-slate-900 rounded-full border border-white/10 flex items-center justify-center shadow-2xl group-hover:scale-105 transition-transform duration-300">
                                            <span className="text-7xl group-hover:rotate-12 transition-transform duration-300">📸</span>
                                        </div>
                                    </div>
                                    <Button
                                        size="lg"
                                        onClick={() => setStep("camera")}
                                        className="text-lg px-12 py-8 rounded-2xl bg-gradient-to-r from-cyan-600 to-purple-600 hover:from-cyan-500 hover:to-purple-500 shadow-xl shadow-purple-500/20 border border-white/20 transition-all hover:scale-105"
                                    >
                                        Launch Scanner
                                    </Button>
                                </motion.div>
                            )}

                            {step === "camera" && (
                                <motion.div
                                    key="camera"
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -20 }}
                                    className="w-full"
                                >
                                    <CameraCapture
                                        onCapture={handleCapture}
                                        isModelLoaded={isModelsLoaded}
                                    />
                                </motion.div>
                            )}

                            {step === "analyzing" && (
                                <motion.div
                                    key="analyzing"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    className="flex flex-col items-center py-20"
                                >
                                    <div className="relative w-40 h-40 mb-12">
                                        <div className="absolute inset-0 border-t-4 border-cyan-500 rounded-full animate-spin shadow-[0_0_30px_rgba(6,182,212,0.5)]"></div>
                                        <div className="absolute inset-3 border-r-4 border-purple-500 rounded-full animate-spin animation-delay-200"></div>
                                        <div className="absolute inset-6 border-b-4 border-pink-500 rounded-full animate-spin animation-delay-500"></div>

                                        <div className="absolute inset-0 flex items-center justify-center z-10">
                                            <div className="w-20 h-20 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center animate-pulse">
                                                <span className="text-4xl">🤖</span>
                                            </div>
                                        </div>
                                    </div>
                                    <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-300 to-purple-300 animate-pulse text-center">
                                        Analyzing Facial Geometry...
                                    </h2>
                                    <p className="text-slate-400 mt-4">Decoding Vibe • Calculating Cuteness • Estimating Age</p>
                                </motion.div>
                            )}

                            {step === "result" && result && imageSrc && (
                                <motion.div
                                    key="result"
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="w-full"
                                >
                                    <ResultCard
                                        result={result}
                                        imageSrc={imageSrc}
                                        onReset={handleReset}
                                    />
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>

                {/* Features Section */}
                <Features />

                {/* About / Founder Section */}
                <About />

                <footer className="mt-16 text-slate-600 text-sm">
                    &copy; {new Date().getFullYear()} Face AI. All rights reserved.
                </footer>
            </div>
        </main>
    );
}
