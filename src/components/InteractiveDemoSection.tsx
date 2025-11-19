"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";

export default function InteractiveDemoSection() {
    const [sliderPosition, setSliderPosition] = useState(50);
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    return (
        <section ref={ref} className="py-24 bg-gradient-to-b from-purple-50 to-white dark:from-purple-950/20 dark:to-background">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-4">
                        See the <span className="gradient-text">AI Magic</span> in Action
                    </h2>
                    <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                        Drag the slider to compare before and after. Watch your photos transform instantly.
                    </p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="max-w-4xl mx-auto"
                >
                    {/* Before/After Slider */}
                    <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-[4/3] group">
                        {/* Before Image */}
                        <div className="absolute inset-0">
                            <Image
                                src="/images/before-portrait.png"
                                alt="Before AI Enhancement"
                                fill
                                className="object-cover"
                            />
                            <div className="absolute bottom-4 left-4 bg-black/70 text-white px-4 py-2 rounded-full text-sm font-semibold backdrop-blur-sm">
                                Before
                            </div>
                        </div>

                        {/* After Image with clip-path */}
                        <div
                            className="absolute inset-0 overflow-hidden"
                            style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
                        >
                            <Image
                                src="/images/after-portrait.png"
                                alt="After AI Enhancement"
                                fill
                                className="object-cover"
                            />
                            <div className="absolute bottom-4 right-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white px-4 py-2 rounded-full text-sm font-semibold backdrop-blur-sm">
                                After
                            </div>
                        </div>

                        {/* Slider control */}
                        <div
                            className="absolute inset-y-0 w-1 bg-white cursor-ew-resize group-hover:w-1.5 transition-all"
                            style={{ left: `${sliderPosition}%` }}
                        >
                            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                                <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 9l4-4 4 4m0 6l-4 4-4-4" />
                                </svg>
                            </div>
                        </div>

                        {/* Interactive overlay */}
                        <input
                            type="range"
                            min="0"
                            max="100"
                            value={sliderPosition}
                            onChange={(e) => setSliderPosition(Number(e.target.value))}
                            className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-10"
                        />
                    </div>

                    {/* Features highlight */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                        className="mt-12 grid md:grid-cols-3 gap-6"
                    >
                        <div className="text-center p-6 rounded-xl bg-white dark:bg-card shadow-lg">
                            <div className="text-3xl mb-2">⚡</div>
                            <h3 className="font-semibold mb-1">Instant Processing</h3>
                            <p className="text-sm text-muted-foreground">Results in under 1 second</p>
                        </div>
                        <div className="text-center p-6 rounded-xl bg-white dark:bg-card shadow-lg">
                            <div className="text-3xl mb-2">🎨</div>
                            <h3 className="font-semibold mb-1">Professional Quality</h3>
                            <p className="text-sm text-muted-foreground">Studio-grade enhancements</p>
                        </div>
                        <div className="text-center p-6 rounded-xl bg-white dark:bg-card shadow-lg">
                            <div className="text-3xl mb-2">✨</div>
                            <h3 className="font-semibold mb-1">One-Tap Magic</h3>
                            <p className="text-sm text-muted-foreground">No technical skills needed</p>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                        transition={{ duration: 0.6, delay: 0.5 }}
                        className="mt-8 text-center"
                    >
                        <Button
                            size="lg"
                            className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white text-lg px-8 py-6 rounded-full font-semibold shadow-lg hover:scale-105 transition-transform"
                        >
                            Try It Free Now
                        </Button>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}
