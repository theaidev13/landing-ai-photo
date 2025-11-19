"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Upload, Wand2, Download } from "lucide-react";

const steps = [
    {
        icon: Upload,
        title: "Upload Your Photo",
        description: "Choose a photo from your gallery or take a new one with your camera.",
        color: "from-slate-700 to-slate-900"
    },
    {
        icon: Wand2,
        title: "AI Does the Magic",
        description: "Our advanced AI analyzes and enhances your photo automatically in seconds.",
        color: "from-blue-600 to-blue-800"
    },
    {
        icon: Download,
        title: "Save & Share",
        description: "Download your enhanced photo or share it directly to social media.",
        color: "from-slate-600 to-slate-800"
    }
];

export default function HowItWorksSection() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    return (
        <section ref={ref} className="py-24 bg-background relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute inset-0 opacity-5">
                <div className="absolute top-20 left-10 w-72 h-72 bg-purple-500 rounded-full blur-3xl" />
                <div className="absolute bottom-20 right-10 w-96 h-96 bg-pink-500 rounded-full blur-3xl" />
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-4">
                        How It Works
                    </h2>
                    <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                        Just three simple steps to transform your photos into masterpieces.
                    </p>
                </motion.div>

                <div className="relative">
                    {/* Connection line */}
                    <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-slate-700 via-blue-600 to-slate-700 transform -translate-y-1/2 opacity-30" />

                    <div className="grid lg:grid-cols-3 gap-8 lg:gap-12">
                        {steps.map((step, index) => {
                            const Icon = step.icon;
                            return (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 50 }}
                                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                                    transition={{ duration: 0.5, delay: index * 0.2 }}
                                    className="relative"
                                >
                                    <div className="bg-card rounded-2xl p-8 shadow-lg border hover:border-slate-600 transition-all hover:shadow-2xl">
                                        {/* Step number */}
                                        <div className="absolute -top-4 -left-4 w-12 h-12 bg-gradient-to-br from-blue-600 to-blue-800 rounded-full flex items-center justify-center text-white font-bold text-xl shadow-lg z-10">
                                            {index + 1}
                                        </div>

                                        {/* Icon */}
                                        <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center mb-6 mx-auto shadow-lg`}>
                                            <Icon className="w-10 h-10 text-white" />
                                        </div>

                                        {/* Content */}
                                        <h3 className="text-2xl font-bold mb-3 text-center">
                                            {step.title}
                                        </h3>
                                        <p className="text-muted-foreground text-center">
                                            {step.description}
                                        </p>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>

                {/* Bottom stats */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                    transition={{ duration: 0.6, delay: 0.6 }}
                    className="mt-20 text-center"
                >
                    <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-purple-100 to-pink-100 dark:from-purple-900/30 dark:to-pink-900/30">
                        <span className="text-2xl">⚡</span>
                        <span className="font-semibold">
                            Average processing time: <span className="text-purple-600 dark:text-purple-400">0.8 seconds</span>
                        </span>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
