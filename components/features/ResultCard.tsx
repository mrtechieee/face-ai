"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { FunAnalysisResult } from '@/lib/face-analysis';
import { Share2, RefreshCw } from 'lucide-react';

interface ResultCardProps {
    result: FunAnalysisResult;
    imageSrc: string;
    onReset: () => void;
}

const CircularProgress = ({ value, label, color }: { value: number, label: string, color: string }) => {
    const radius = 35;
    const circumference = 2 * Math.PI * radius;
    const strokeDashoffset = circumference - (value / 10) * circumference;

    return (
        <div className="flex flex-col items-center gap-2">
            <div className="relative w-24 h-24">
                <svg className="w-full h-full transform -rotate-90">
                    <circle
                        cx="48"
                        cy="48"
                        r={radius}
                        stroke="currentColor"
                        strokeWidth="8"
                        fill="transparent"
                        className="text-white/10"
                    />
                    <motion.circle
                        initial={{ strokeDashoffset: circumference }}
                        animate={{ strokeDashoffset }}
                        transition={{ duration: 1.5, ease: "easeOut" }}
                        cx="48"
                        cy="48"
                        r={radius}
                        stroke={color}
                        strokeWidth="8"
                        fill="transparent"
                        strokeDasharray={circumference}
                        strokeLinecap="round"
                    />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center text-xl font-bold">
                    {value}
                </div>
            </div>
            <span className="text-sm font-medium opacity-80">{label}</span>
        </div>
    );
};

const ResultCard: React.FC<ResultCardProps> = ({ result, imageSrc, onReset }) => {
    return (
        <div className="w-full max-w-2xl mx-auto p-4">
            <Card className="overflow-hidden border-0 bg-white/10 backdrop-blur-xl shadow-2xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-8 flex flex-col items-center text-center"
                >
                    <div className="relative mb-8">
                        <div className="absolute -inset-4 bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 rounded-full blur-lg opacity-75 animate-pulse" />
                        <img
                            src={imageSrc}
                            alt="Analyzed Face"
                            className="relative w-32 h-32 rounded-full object-cover border-4 border-white shadow-lg"
                        />
                        <div className="absolute -bottom-2 -right-2 text-4xl transform hover:scale-110 transition-transform cursor-default">
                            {result.emoji}
                        </div>
                    </div>

                    <h2 className="text-3xl font-bold mb-2 bg-clip-text text-transparent bg-gradient-to-r from-pink-300 to-indigo-300">
                        {result.vibe}
                    </h2>
                    <div className="flex items-center gap-2 mb-4">
                        <span className={`px-4 py-1 rounded-full text-sm font-semibold capitalize ${result.gender === 'male' ? 'bg-blue-500/20 text-blue-200' : 'bg-pink-500/20 text-pink-200'
                            }`}>
                            {result.gender} • {result.age}y
                        </span>
                    </div>

                    <p className="text-lg text-white/80 mb-8 max-w-md">
                        {result.summary}
                    </p>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8 w-full">
                        {/* Shared */}
                        <CircularProgress value={result.happiness} label="Happiness" color="#FCD34D" />
                        <CircularProgress value={result.attractive} label="Attractive" color="#818CF8" />

                        {/* Male Specific */}
                        {result.gender === 'male' && (
                            <>
                                <CircularProgress value={result.handsome!} label="Handsome" color="#3B82F6" />
                                <CircularProgress value={result.faceShapeScore!} label="Face Shape" color="#6366F1" />
                            </>
                        )}

                        {/* Female Specific */}
                        {result.gender === 'female' && (
                            <>
                                <CircularProgress value={result.cuteness!} label="Cuteness" color="#F472B6" />
                                <CircularProgress value={result.glamorous!} label="Glamorous" color="#EC4899" />
                            </>
                        )}

                        {/* Extra Shared */}
                        <CircularProgress value={result.charming} label="Charming" color="#A78BFA" />
                    </div>

                    <div className="flex gap-4 w-full">
                        <Button onClick={onReset} variant="outline" className="flex-1">
                            <RefreshCw className="mr-2 h-4 w-4" /> Try Again
                        </Button>
                        {/* Share functionality would go here */}
                        {/* <Button variant="secondary" className="flex-1">
              <Share2 className="mr-2 h-4 w-4" /> Share
            </Button> */}
                    </div>
                </motion.div>
            </Card>
        </div>
    );
};

export default ResultCard;
