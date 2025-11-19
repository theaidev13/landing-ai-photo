"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Check, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

const plans = [
    {
        name: "Free",
        price: "$0",
        period: "forever",
        description: "Perfect for casual users",
        features: [
            "5 photos per day",
            "Basic AI filters",
            "720p export",
            "Watermark on exports",
            "Community support"
        ],
        cta: "Download Free",
        popular: false
    },
    {
        name: "Pro",
        price: "$9.99",
        period: "per month",
        description: "Best for creators & influencers",
        features: [
            "Unlimited photos",
            "All AI features",
            "4K export quality",
            "No watermarks",
            "Batch processing",
            "Priority support",
            "Early access to features",
            "Cloud storage (10GB)"
        ],
        cta: "Start Free Trial",
        popular: true
    },
    {
        name: "Team",
        price: "$29.99",
        period: "per month",
        description: "For teams & businesses",
        features: [
            "Everything in Pro",
            "5 team members",
            "Brand presets",
            "Team collaboration",
            "Cloud storage (100GB)",
            "API access",
            "Dedicated support",
            "Custom branding"
        ],
        cta: "Contact Sales",
        popular: false
    }
];

export default function PricingSection() {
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
                        Simple, <span className="gradient-text">Transparent</span> Pricing
                    </h2>
                    <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                        Choose the perfect plan for your needs. All plans include a 7-day free trial.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                    {plans.map((plan, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="relative"
                        >
                            {plan.popular && (
                                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-10">
                                    <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-4 py-1 rounded-full text-sm font-semibold flex items-center gap-1 shadow-lg">
                                        <Sparkles className="w-4 h-4" />
                                        Most Popular
                                    </div>
                                </div>
                            )}

                            <Card className={`h-full ${plan.popular ? 'border-2 border-blue-500 shadow-2xl scale-105 bg-slate-900/50' : 'border hover:border-slate-600 bg-card/50'} transition-all duration-300`}>
                                <CardHeader className="text-center pb-8 pt-8">
                                    <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                                    <div className="mb-2">
                                        <span className="text-5xl font-bold">{plan.price}</span>
                                        <span className="text-muted-foreground ml-2">/ {plan.period}</span>
                                    </div>
                                    <p className="text-sm text-muted-foreground">{plan.description}</p>
                                </CardHeader>

                                <CardContent className="space-y-6">
                                    <ul className="space-y-3">
                                        {plan.features.map((feature, i) => (
                                            <li key={i} className="flex items-start gap-3">
                                                <Check className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                                                <span className="text-sm">{feature}</span>
                                            </li>
                                        ))}
                                    </ul>

                                    <Button
                                        className={`w-full ${plan.popular
                                            ? 'bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white'
                                            : 'bg-slate-800 hover:bg-slate-700 text-white border border-slate-600'
                                            } rounded-full py-6 font-semibold text-lg shadow-lg hover:scale-105 transition-transform`}
                                    >
                                        {plan.cta}
                                    </Button>
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))}
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    className="mt-12 text-center text-sm text-muted-foreground"
                >
                    <p>All plans include a 7-day free trial. No credit card required. Cancel anytime.</p>
                </motion.div>
            </div>
        </section>
    );
}
