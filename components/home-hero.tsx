'use client';

import Link from 'next/link';
import { ArrowRight, Building2, CheckCircle2, Shield, Users } from 'lucide-react';
import { motion } from 'framer-motion';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.8,
      ease: [0.16, 1, 0.3, 1] as any,
    },
  },
};

const metrics = [
  { label: 'Years of Experience', value: '15+', icon: Shield },
  { label: 'Completed Projects', value: '30+', icon: CheckCircle2 },
  { label: 'Ongoing Projects', value: '5+', icon: Building2 },
  { label: 'Clients Served', value: '50+', icon: Users },
];

export default function HomeHero() {
  return (
    <section className="relative min-h-[90vh] flex items-center bg-background overflow-hidden pt-32 pb-20">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl pointer-events-none">
        <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-accent/10 rounded-full blur-[120px] animate-pulse-slow" />
        <div className="absolute bottom-[10%] left-[-10%] w-[400px] h-[400px] bg-primary/5 rounded-full blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div
            className="text-center lg:text-left"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 border border-accent/20 mb-8">
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              <span className="text-accent font-semibold text-xs md:text-sm tracking-wider uppercase">Building the Future of Lagos</span>
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="text-5xl md:text-7xl lg:text-8xl font-black text-foreground mb-8 leading-[1.1] tracking-tight text-balance uppercase"
            >
              Engineering Excellence <br />
              <span className="text-accent underline decoration-accent/20 underline-offset-4">In Every Detail.</span>
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="text-lg md:text-2xl text-muted-foreground mb-12 max-w-2xl mx-auto lg:mx-0 leading-relaxed md:font-medium"
            >
              Skatenne Investment Ltd specializes in high-end construction, innovative finishing, and precision project management for visionary clients across Nigeria.
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-5 justify-center lg:justify-start mb-16"
            >
              <Link href="/contact" className="group shine relative overflow-hidden inline-flex items-center justify-center bg-accent text-accent-foreground px-10 py-5 rounded-2xl font-bold transition-all duration-500 shadow-xl shadow-accent/25 hover:shadow-2xl hover:shadow-accent/40 hover:-translate-y-1 uppercase tracking-widest leading-none">
                <span className="relative z-10 flex items-center gap-2">
                  Start Your Project
                  <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </span>
                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
              </Link>
              <Link href="/projects" className="inline-flex items-center justify-center glass hover:bg-card/90 text-foreground px-10 py-5 rounded-2xl font-bold transition-all duration-300 gap-2 border border-border/100 hover:border-accent shadow-sm hover:shadow-md hover:-translate-y-1 uppercase tracking-widest leading-none">
                Browse Portfolio
              </Link>
            </motion.div>
          </motion.div>

          {/* Image Section */}
          <motion.div
            initial={{ opacity: 0, x: 50, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            className="relative lg:block"
          >
            <div className="relative aspect-[4/5] md:aspect-square lg:aspect-[4/5] rounded-[3rem] overflow-hidden shadow-2xl group">
              <img
                src="/construction-hero.jpg"
                alt="Modern Construction Project"
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-60" />

              {/* Floating Element */}
              <div className="absolute bottom-8 left-8 right-8 glass p-6 rounded-3xl border border-white/20 shadow-2xl translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-accent font-black text-xs uppercase tracking-widest mb-1">Latest Project</p>
                    <p className="text-foreground font-bold">Lekki Waterfront Estate</p>
                  </div>
                  <div className="w-12 h-12 rounded-2xl bg-accent/20 flex items-center justify-center text-accent">
                    <Building2 size={24} />
                  </div>
                </div>
              </div>
            </div>

            {/* Decorative frames */}
            <div className="absolute -top-6 -right-6 w-32 h-32 border-t-4 border-r-4 border-accent rounded-tr-[3rem] -z-10" />
            <div className="absolute -bottom-6 -left-6 w-32 h-32 border-b-4 border-l-4 border-accent rounded-bl-[3rem] -z-10" />
          </motion.div>
        </div>

        {/* Trust Metrics */}
        <motion.div
          variants={itemVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8 mt-20"
        >
          {metrics.map((metric, idx) => (
            <div
              key={idx}
              className="group relative p-6 md:p-8 rounded-[2rem] glass hover:bg-card transition-all duration-500 hover:shadow-2xl hover:shadow-accent/5 overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                <metric.icon size={80} />
              </div>
              <p className="text-4xl md:text-5xl font-black text-accent mb-2 tracking-tighter">{metric.value}</p>
              <p className="text-muted-foreground font-semibold text-sm md:text-base uppercase tracking-wider">{metric.label}</p>
              <div className="absolute bottom-0 left-0 w-full h-1 bg-accent/20 scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500" />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
