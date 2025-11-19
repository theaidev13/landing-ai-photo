"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import {
    Wand2,
    Eraser,
    Sparkles,
    Palette,
    Zap,
    ImageIcon,
    Layers,
    Stars
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";

const features = [
    {
        icon: Eraser,
        title: "AI Background Removal",
        description: "Remove backgrounds instantly with pixel-perfect precision. No manual selection needed.",
        image: "/images/feature-bg-removal.png",
        color: "from-slate-600 to-slate-800"
    },
    {
        icon: Wand2,
        title: "Smart Portrait Enhancement",
        description: "Automatically enhance faces with natural skin smoothing, eye brightening, and more.",
        image: "/images/before-portrait.png",
        color: "from-blue-600 to-blue-800"
    },
    {
        icon: Palette,
        title: "Artistic Style Transfer",
        description: "Transform your photos into paintings, sketches, or apply famous art styles.",
        image: "/images/feature-style.png",
        color: "from-slate-700 to-slate-900"
    },
    {
        icon: Sparkles,
        title: "HDR Enhancement",
        description: "Bring out details in shadows and highlights with AI-powered HDR processing.",
        image: "/images/gallery-landscape.png",
        color: "from-indigo-600 to-indigo-800"
    },
    {
        icon: Zap,
        title: "One-Tap Filters",
        description: "100+ AI-optimized filters that adapt to your photo's content automatically.",
        image: "/images/after-portrait.png",
        color: "from-slate-600 to-gray-800"
    },
    {
        icon: ImageIcon,
        title: "Object Removal",
        description: "Remove unwanted objects, people, or blemishes with intelligent fill.",
        image: "/images/feature-bg-removal.png",
        color: "from-slate-700 to-slate-900"
    },
    {
        icon: Layers,
        title: "Batch Processing",
        description: "Edit multiple photos at once with consistent results across all images.",
        image: "/images/gallery-landscape.png",
        color: "from-blue-700 to-slate-800"
    },
    {
        icon: Stars,
        title: "Sky Replacement",
        description: "Replace boring skies with stunning sunsets, starry nights, and more.",
        image: "/images/gallery-landscape.png",
        color: "from-slate-600 to-slate-800"
    }
];

function FeatureCard({ feature, index }: { feature: typeof features[0]; index: number }) {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });
    const Icon = feature.icon;

    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
        >
            <Card className="group hover:shadow-2xl transition-all duration-300 overflow-hidden border hover:border-slate-600 h-full bg-card/50">
                <CardContent className="p-6">
                    <div className="relative mb-4 rounded-lg overflow-hidden aspect-video">
                        <Image
                            src={feature.image}
                            alt={feature.title}
                            fill
                            className="object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                        <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-20 transition-opacity duration-300`} />
                    </div>

                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                        <Icon className="w-6 h-6 text-white" />
                    </div>

                    <h3 className="text-xl font-bold mb-2 group-hover:text-purple-600 transition-colors">
                        {feature.title}
                    </h3>

                    <p className="text-muted-foreground">
                        {feature.description}
                    </p>
                </CardContent>
            </Card>
        </motion.div>
    );
}

export default function FeaturesSection() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    return (
        <section ref={ref} className="py-24 bg-background">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-4">
                        Powerful AI Features
                    </h2>
                    <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                        Professional-grade editing tools powered by cutting-edge AI technology, designed for everyone.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {features.map((feature, index) => (
                        <FeatureCard key={index} feature={feature} index={index} />
                    ))}
                </div>
            </div>
        </section>
    );
}
