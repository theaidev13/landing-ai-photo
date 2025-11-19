"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Star, Quote } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const testimonials = [
    {
        name: "Sarah Johnson",
        role: "Content Creator",
        avatar: "👩‍💼",
        rating: 5,
        text: "This app has completely transformed my Instagram game! The AI features are incredible and save me hours of editing time."
    },
    {
        name: "Michael Chen",
        role: "Professional Photographer",
        avatar: "👨‍💻",
        rating: 5,
        text: "As a pro photographer, I'm impressed. The AI enhancement quality rivals my desktop software, but it's instant!"
    },
    {
        name: "Emma Davis",
        role: "Travel Blogger",
        avatar: "👩‍🎨",
        rating: 5,
        text: "Perfect for editing on the go. The background removal feature alone is worth it. Highly recommended!"
    },
    {
        name: "David Martinez",
        role: "Marketing Manager",
        avatar: "👨‍💼",
        rating: 5,
        text: "We use this for all our social media content. The batch processing feature is a game-changer for our team."
    },
    {
        name: "Lisa Thompson",
        role: "Influencer",
        avatar: "👩",
        rating: 5,
        text: "I've tried every photo app out there. This is hands down the best. The AI portrait enhancement is unreal!"
    },
    {
        name: "James Wilson",
        role: "Small Business Owner",
        avatar: "👨‍🏫",
        rating: 5,
        text: "Makes our product photos look professional without hiring a photographer. Incredible value!"
    }
];

function TestimonialCard({ testimonial, index }: { testimonial: typeof testimonials[0]; index: number }) {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-50px" });

    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
        >
            <Card className="h-full hover:shadow-xl transition-shadow duration-300 border-2 hover:border-purple-500/50">
                <CardContent className="p-6">
                    <Quote className="w-8 h-8 text-purple-500 mb-4 opacity-20" />

                    <div className="flex gap-1 mb-4">
                        {[...Array(testimonial.rating)].map((_, i) => (
                            <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        ))}
                    </div>

                    <p className="text-foreground mb-6 leading-relaxed">
                        "{testimonial.text}"
                    </p>

                    <div className="flex items-center gap-3">
                        <div className="text-3xl">{testimonial.avatar}</div>
                        <div>
                            <div className="font-semibold">{testimonial.name}</div>
                            <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </motion.div>
    );
}

export default function TestimonialsSection() {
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
                        Loved by <span className="gradient-text">Millions</span>
                    </h2>
                    <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                        Don't just take our word for it. Here's what our users have to say.
                    </p>

                    {/* Stats */}
                    <div className="mt-8 flex flex-wrap justify-center gap-8">
                        <div className="text-center">
                            <div className="text-4xl font-bold gradient-text mb-1">4.9★</div>
                            <div className="text-sm text-muted-foreground">App Store Rating</div>
                        </div>
                        <div className="text-center">
                            <div className="text-4xl font-bold gradient-text mb-1">500K+</div>
                            <div className="text-sm text-muted-foreground">5-Star Reviews</div>
                        </div>
                        <div className="text-center">
                            <div className="text-4xl font-bold gradient-text mb-1">10M+</div>
                            <div className="text-sm text-muted-foreground">Happy Users</div>
                        </div>
                    </div>
                </motion.div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {testimonials.map((testimonial, index) => (
                        <TestimonialCard key={index} testimonial={testimonial} index={index} />
                    ))}
                </div>
            </div>
        </section>
    );
}
