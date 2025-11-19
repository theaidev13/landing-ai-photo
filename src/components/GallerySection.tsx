"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import { Card } from "@/components/ui/card";

const galleryImages = [
    {
        src: "/images/before-portrait.png",
        title: "Portrait Enhancement",
        category: "Portrait"
    },
    {
        src: "/images/after-portrait.png",
        title: "Professional Retouch",
        category: "Portrait"
    },
    {
        src: "/images/gallery-landscape.png",
        title: "Landscape HDR",
        category: "Landscape"
    },
    {
        src: "/images/feature-style.png",
        title: "Artistic Style",
        category: "Artistic"
    },
    {
        src: "/images/feature-bg-removal.png",
        title: "Background Removal",
        category: "Editing"
    },
    {
        src: "/images/gallery-landscape.png",
        title: "Sky Replacement",
        category: "Landscape"
    }
];

export default function GallerySection() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    return (
        <section ref={ref} className="py-24 bg-gradient-to-b from-white to-purple-50 dark:from-background dark:to-purple-950/20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-4">
                        Stunning <span className="gradient-text">Transformations</span>
                    </h2>
                    <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                        See what our community has created with AI Photo Editor.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {galleryImages.map((image, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                        >
                            <Card className="group relative overflow-hidden cursor-pointer hover:shadow-2xl transition-all duration-300">
                                <div className="relative aspect-square">
                                    <Image
                                        src={image.src}
                                        alt={image.title}
                                        fill
                                        className="object-cover group-hover:scale-110 transition-transform duration-500"
                                    />

                                    {/* Overlay */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                        <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                                            <span className="inline-block px-3 py-1 rounded-full bg-blue-600 text-white text-xs font-semibold mb-2">
                                                {image.category}
                                            </span>
                                            <h3 className="text-white font-bold text-lg">
                                                {image.title}
                                            </h3>
                                        </div>
                                    </div>
                                </div>
                            </Card>
                        </motion.div>
                    ))}
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                    transition={{ duration: 0.6, delay: 0.6 }}
                    className="mt-12 text-center"
                >
                    <p className="text-muted-foreground">
                        Join millions of users creating stunning photos every day
                    </p>
                </motion.div>
            </div>
        </section>
    );
}
