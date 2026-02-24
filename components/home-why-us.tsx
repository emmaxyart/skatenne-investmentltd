'use client';

import { CheckCircle2, Trophy, Clock, Target } from 'lucide-react';
import { motion } from 'framer-motion';

const reasons = [
  { text: 'Quality materials and modern construction techniques', icon: Trophy },
  { text: 'Experienced engineers and project managers', icon: Target },
  { text: 'On-time project delivery', icon: Clock },
  { text: 'Transparent communication', icon: CheckCircle2 },
  { text: 'Customer satisfaction guaranteed', icon: CheckCircle2 },
  { text: 'Professional and skilled workforce', icon: Target }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { x: -20, opacity: 0 },
  visible: {
    x: 0,
    opacity: 1,
    transition: {
      duration: 0.5,
      ease: 'easeOut' as any,
    },
  },
};

export default function HomeWhyUs() {
  return (
    <section className="py-24 md:py-32 bg-background relative overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
          >
            <motion.span variants={itemVariants} className="text-accent font-bold text-xs md:text-sm tracking-[0.2em] uppercase">Why Choose Us</motion.span>
            <motion.h2 variants={itemVariants} className="text-4xl md:text-6xl font-black text-foreground mb-8 mt-4 tracking-tighter leading-tight">
              The Standard of <br />
              <span className="text-accent">Construction Excellence.</span>
            </motion.h2>
            <motion.p variants={itemVariants} className="text-lg text-muted-foreground mb-12 leading-relaxed font-medium">
              With over 15 years of experience, we deliver construction solutions that exceed expectations through quality workmanship, timely delivery, and lasting results.
            </motion.p>

            <motion.div variants={containerVariants} className="grid sm:grid-cols-2 gap-6">
              {reasons.map((reason, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="flex gap-4 items-center group p-4 rounded-2xl glass hover:bg-card border border-border/50 hover:border-accent/30 transition-all duration-300"
                >
                  <div className="p-2 rounded-xl bg-accent/10 group-hover:bg-accent group-hover:text-accent-foreground transition-colors duration-300">
                    <reason.icon size={20} />
                  </div>
                  <p className="text-foreground text-sm font-bold leading-tight">{reason.text}</p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotate: 1 }}
            whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: 'easeOut' }}
            className="relative"
          >
            <div className="absolute -inset-10 bg-accent/10 rounded-full blur-[100px] opacity-50" />
            <div className="relative bg-card rounded-[3rem] p-10 md:p-14 border border-border/100 shadow-2xl overflow-hidden group">
              <div className="absolute top-0 right-0 w-64 h-64 bg-accent/5 rounded-full -mr-32 -mt-32 group-hover:scale-110 transition-transform duration-700" />

              <h3 className="text-2xl md:text-4xl font-black text-foreground mb-8 tracking-tight">Our Commitment to You</h3>
              <p className="text-muted-foreground mb-12 leading-relaxed text-lg font-medium italic">
                "Skatenne Investment Ltd is dedicated to delivering durable, innovative, and cost-effective construction solutions. We focus on excellence, safety, and professionalism in every project we undertake."
              </p>

              <div className="grid grid-cols-2 gap-6">
                <div className="bg-background/50 backdrop-blur-md p-8 rounded-[2rem] border border-border/50 group-hover:border-accent/30 transition-colors">
                  <p className="text-accent font-black text-5xl tracking-tighter">15+</p>
                  <p className="text-sm font-bold text-muted-foreground mt-2 uppercase tracking-widest">Experience</p>
                </div>
                <div className="bg-background/50 backdrop-blur-md p-8 rounded-[2rem] border border-border/50 group-hover:border-accent/30 transition-colors">
                  <p className="text-accent font-black text-5xl tracking-tighter">30+</p>
                  <p className="text-sm font-bold text-muted-foreground mt-2 uppercase tracking-widest">Mastery</p>
                </div>
              </div>

              <div className="mt-12 pt-12 border-t border-border/50 flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center">
                  <span className="text-accent font-black">S</span>
                </div>
                <div>
                  <p className="font-black text-foreground tracking-tight">Director</p>
                  <p className="text-xs font-bold text-accent uppercase tracking-[0.2em]">Skatenne Investment Ltd</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
