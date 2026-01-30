"use client";

import { motion } from "framer-motion";
import { Linkedin, Twitter, Code2 } from "lucide-react";

export const About = () => {
    return (
        <section id="about" className="py-24 relative w-full border-t border-white/5">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

                    {/* Founder/Dev Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="relative"
                    >
                        {/* Subtle glow behind text */}
                        <div className="absolute -left-20 -top-20 w-64 h-64 bg-cyan-500/10 blur-[80px] rounded-full pointer-events-none" />

                        <div className="relative inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-sm font-semibold mb-6 shadow-[0_0_15px_rgba(6,182,212,0.2)]">
                            <Code2 size={16} />
                            <span>Meet the Creator</span>
                        </div>
                        <h2 className="relative text-4xl md:text-5xl font-bold mb-6 text-white leading-tight">
                            Designed & Developed by <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 animate-pulse">
                                Prashant Kumar
                            </span>
                        </h2>
                        <p className="relative text-slate-300 text-lg mb-8 leading-relaxed max-w-lg">
                            Face AI is a passion project born from the intersection of modern web design and artificial intelligence.
                            Prashant is a full-stack developer and UI designer dedicated to building immersive, interactive digital experiences.
                        </p>

                        <div className="relative flex gap-4">
                            <a href="#" className="p-3.5 rounded-full bg-slate-800/50 hover:bg-blue-600 hover:scale-110 transition-all text-white border border-white/10 hover:border-transparent hover:shadow-[0_0_20px_rgba(37,99,235,0.5)]">
                                <Linkedin size={24} />
                            </a>
                            <a href="#" className="p-3.5 rounded-full bg-slate-800/50 hover:bg-sky-500 hover:scale-110 transition-all text-white border border-white/10 hover:border-transparent hover:shadow-[0_0_20px_rgba(14,165,233,0.5)]">
                                <Twitter size={24} />
                            </a>
                        </div>
                    </motion.div>

                    {/* Mission / Details */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="bg-[#0f172a]/50 border border-cyan-500/20 rounded-3xl p-8 md:p-12 relative overflow-hidden group hover:border-cyan-500/40 transition-colors shadow-2xl"
                    >
                        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-purple-500/5" />
                        <div className="absolute top-0 right-0 p-32 bg-purple-600/20 blur-[100px] rounded-full pointer-events-none group-hover:bg-purple-600/30 transition-colors" />

                        <h3 className="text-2xl font-bold mb-6 text-white relative z-10 flex items-center gap-2">
                            <span className="text-cyan-400">⚡</span> Why Face AI?
                        </h3>
                        <ul className="space-y-6 text-slate-300 relative z-10">
                            <li className="flex items-start gap-4 p-4 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors">
                                <span className="w-2 h-2 rounded-full bg-cyan-400 mt-2.5 shrink-0 shadow-[0_0_10px_rgba(34,211,238,0.8)]" />
                                <span>
                                    <strong className="text-white block mb-1">Privacy First</strong>
                                    No images are ever sent to a server. All analysis happens locally in your browser.
                                </span>
                            </li>
                            <li className="flex items-start gap-4 p-4 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors">
                                <span className="w-2 h-2 rounded-full bg-purple-400 mt-2.5 shrink-0 shadow-[0_0_10px_rgba(192,132,252,0.8)]" />
                                <span>
                                    <strong className="text-white block mb-1">Innovative Tech</strong>
                                    Built with Next.js 14, TensorFlow.js, and face-api.js for state-of-the-art performance.
                                </span>
                            </li>
                            <li className="flex items-start gap-4 p-4 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors">
                                <span className="w-2 h-2 rounded-full bg-pink-400 mt-2.5 shrink-0 shadow-[0_0_10px_rgba(244,114,182,0.8)]" />
                                <span>
                                    <strong className="text-white block mb-1">Design Driven</strong>
                                    A focus on aesthetics and user experience that stands out from typical AI tools.
                                </span>
                            </li>
                        </ul>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};
