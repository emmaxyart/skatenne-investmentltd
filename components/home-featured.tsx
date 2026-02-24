'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Building2, MapPin } from 'lucide-react';
import Link from 'next/link';

export default function HomeFeatured() {
    return (
        <section className="py-24 md:py-32 bg-secondary/30 relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                        className="relative order-2 lg:order-1"
                    >
                        <div className="relative aspect-video rounded-[2.5rem] overflow-hidden shadow-2xl group">
                            <img
                                src="/construction-hero.jpg"
                                alt="Featured Project"
                                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
                        </div>
                        {/* Decorative element */}
                        <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-accent/20 rounded-full blur-3xl -z-10" />
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                        className="order-1 lg:order-2"
                    >
                        <span className="text-accent font-bold text-xs md:text-sm tracking-[0.2em] uppercase mb-4 block">Featured Project</span>
                        <h2 className="text-4xl md:text-6xl font-black text-foreground mb-8 tracking-tighter uppercase">
                            The Lekki <br />
                            <span className="text-accent underline decoration-accent/20 underline-offset-4">Waterfront Estate.</span>
                        </h2>
                        <p className="text-lg text-muted-foreground mb-12 leading-relaxed font-medium">
                            A masterpiece of modern engineering and luxury living. This project showcases our commitment to precision, quality, and architectural innovation in the heart of Lagos.
                        </p>

                        <div className="grid grid-cols-2 gap-8 mb-12">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-2xl bg-accent/10 flex items-center justify-center text-accent">
                                    <MapPin size={24} />
                                </div>
                                <div>
                                    <p className="text-xs font-black text-muted-foreground uppercase tracking-widest leading-none mb-1">Location</p>
                                    <p className="text-foreground font-bold">Lekki, Lagos</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-2xl bg-accent/10 flex items-center justify-center text-accent">
                                    <Building2 size={24} />
                                </div>
                                <div>
                                    <p className="text-xs font-black text-muted-foreground uppercase tracking-widest leading-none mb-1">Scope</p>
                                    <p className="text-foreground font-bold">Construction</p>
                                </div>
                            </div>
                        </div>

                        <Link href="/projects" className="inline-flex items-center justify-center bg-foreground text-background hover:bg-accent hover:text-accent-foreground px-10 py-4 rounded-2xl font-black transition-all duration-500 gap-3 shadow-xl hover:-translate-y-1 uppercase tracking-widest text-sm">
                            View Case Study
                            <ArrowRight size={20} />
                        </Link>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
