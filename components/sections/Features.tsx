"use client";

import { motion } from "framer-motion";
import { ScanFace, Sparkles, Zap, BrainCircuit, Heart, Camera } from "lucide-react";

const features = [
    {
        icon: <ScanFace className="w-8 h-8 text-cyan-400" />,
        title: "Advanced Face Detection",
        description: "Real-time 68-point facial landmark detection for precise analysis."
    },
    {
        icon: <BrainCircuit className="w-8 h-8 text-purple-400" />,
        title: "Age & Gender AI",
        description: "Smart estimation of age and gender classification with high accuracy."
    },
    {
        icon: <Sparkles className="w-8 h-8 text-pink-400" />,
        title: "Vibe Analysis",
        description: "Decode your mood and personality aura based on micro-expressions."
    },
    {
        icon: <Heart className="w-8 h-8 text-red-400" />,
        title: "Attractiveness Score",
        description: "Fun, geometry-based scoring logic for Cuteness, Charm, and more."
    },
    {
        icon: <Zap className="w-8 h-8 text-yellow-400" />,
        title: "Instant Results",
        description: "Lightning-fast processing entirely in your browser. Privacy first."
    },
    {
        icon: <Camera className="w-8 h-8 text-indigo-400" />,
        title: "Dual Modes",
        description: "Use your live camera or upload any photo to analyze friends."
    }
];

export const Features = () => {
    return (
        <section id="features" className="py-24 relative w-full">
            <div className="container mx-auto px-4">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-purple-400 mb-4">
                        Powered by AI
                    </h2>
                    <p className="text-slate-400 text-lg max-w-2xl mx-auto">
                        Combining computer vision and custom algorithms to reveal the hidden data in your face.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {features.map((feature, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="relative bg-white/5 backdrop-blur-sm border border-white/10 p-8 rounded-2xl hover:bg-white/10 transition-all duration-300 group cursor-default hover:border-cyan-500/30 hover:shadow-[0_0_30px_rgba(6,182,212,0.15)]"
                        >
                            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 rounded-2xl transition-opacity duration-500" />

                            <div className="relative mb-6 p-4 rounded-xl bg-slate-900/50 inline-block group-hover:scale-110 transition-transform duration-300 border border-white/5 group-hover:border-cyan-500/30 shadow-lg">
                                {feature.icon}
                            </div>
                            <h3 className="relative text-xl font-bold mb-3 text-white group-hover:text-cyan-300 transition-colors">{feature.title}</h3>
                            <p className="relative text-slate-400 leading-relaxed group-hover:text-slate-300 transition-colors">
                                {feature.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
            {/* Background enhancement */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-cyan-900/5 blur-3xl -z-10 rounded-full pointer-events-none" />
        </section>
    );
};
