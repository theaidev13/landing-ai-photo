"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Apple, Smartphone } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function CTASection() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true });

    return (
        <section ref={ref} className="py-24 relative overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
            {/* Grid pattern overlay */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-20" />

            {/* Decorative elements */}
            <div className="absolute inset-0 opacity-10">
                <div className="absolute top-10 left-10 w-64 h-64 bg-white rounded-full blur-3xl" />
                <div className="absolute bottom-10 right-10 w-96 h-96 bg-white rounded-full blur-3xl" />
            </div>

            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
                        Ready to Transform Your Photos?
                    </h2>
                    <p className="text-xl md:text-2xl text-white/90 mb-10 max-w-2xl mx-auto">
                        Join millions of users creating stunning photos with AI. Download now and start your free trial.
                    </p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="flex flex-col sm:flex-row gap-4 justify-center mb-8"
                    >
                        <Button
                            size="lg"
                            className="bg-blue-600 text-white hover:bg-blue-700 text-lg px-8 py-7 rounded-full font-semibold shadow-2xl hover:scale-105 transition-transform flex items-center gap-3"
                        >
                            <Apple className="w-6 h-6" />
                            Download for iOS
                        </Button>
                        <Button
                            size="lg"
                            className="bg-slate-800 text-white hover:bg-slate-700 border border-slate-600 text-lg px-8 py-7 rounded-full font-semibold shadow-2xl hover:scale-105 transition-transform flex items-center gap-3"
                        >
                            <Smartphone className="w-6 h-6" />
                            Download for Android
                        </Button>
                    </motion.div>

                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={isInView ? { opacity: 1 } : { opacity: 0 }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                        className="text-white/80 text-sm"
                    >
                        ⭐ Rated 4.9/5 stars with over 500,000 reviews
                    </motion.p>
                </motion.div>
            </div>
        </section>
    );
}
