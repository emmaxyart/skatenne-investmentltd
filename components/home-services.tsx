'use client';

import Link from 'next/link';
import { Hammer, Droplets, Paintbrush as PaintBrush, Layers, Wrench, ClipboardList, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const services = [
  {
    icon: Hammer,
    title: 'Building & Construction',
    description: 'End-to-end construction services for residential and commercial projects with structural integrity and compliance.',
    color: 'bg-primary/10 text-primary'
  },
  {
    icon: Droplets,
    title: 'Waterproofing Installation',
    description: 'Professional waterproofing solutions protecting buildings from leaks and moisture damage for durability.',
    color: 'bg-secondary/10 text-secondary'
  },
  {
    icon: PaintBrush,
    title: 'Wall Cladding',
    description: 'Modern wall cladding solutions enhancing aesthetics and weather resistance of your buildings.',
    color: 'bg-primary/10 text-primary'
  },
  {
    icon: Layers,
    title: 'Tiles Installation',
    description: 'Precise and durable tile installation for floors and walls combining functionality with elegant design.',
    color: 'bg-secondary/10 text-secondary'
  },
  {
    icon: Wrench,
    title: 'Building Finishing',
    description: 'High-quality finishing services adding value and beauty with clean, modern, professional results.',
    color: 'bg-primary/10 text-primary'
  },
  {
    icon: ClipboardList,
    title: 'Project Management',
    description: 'Efficient project management from planning to execution ensuring quality, efficiency, and timely delivery.',
    color: 'bg-secondary/10 text-secondary'
  }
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

const cardVariants = {
  hidden: { y: 30, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.6,
      ease: [0.16, 1, 0.3, 1] as any,
    },
  },
};

export default function HomeServices() {
  return (
    <section className="py-24 md:py-32 bg-background relative overflow-hidden">
      {/* Subtle background detail */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-accent/3 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-20">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-accent font-bold text-xs md:text-sm tracking-[0.2em] uppercase"
          >
            Our Expertise
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-black text-foreground mb-6 mt-4 tracking-tighter"
          >
            Crafting Quality <span className="text-accent">Solutions</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-muted-foreground max-w-2xl mx-auto font-medium"
          >
            We combine high-quality materials with master craftsmanship to deliver results that exceed expectations.
          </motion.p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20"
        >
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={index}
                variants={cardVariants}
                className="group p-10 rounded-[2.5rem] glass hover:bg-card border border-border/80 hover:border-accent/50 transition-all duration-500 hover:shadow-2xl hover:shadow-accent/5 relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-700" />

                <div className={`w-16 h-16 ${service.color} rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-500`}>
                  <Icon className="w-8 h-8" />
                </div>

                <h3 className="text-xl md:text-2xl font-black text-foreground mb-4 group-hover:text-accent transition-colors tracking-tight">
                  {service.title}
                </h3>
                <p className="text-muted-foreground text-base leading-relaxed font-medium mb-8">
                  {service.description}
                </p>

                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 text-sm font-bold text-accent uppercase tracking-widest group/link"
                >
                  Learn More
                  <ArrowRight size={16} className="group-hover/link:translate-x-1 transition-transform" />
                </Link>
              </motion.div>
            );
          })}
        </motion.div>

        <div className="text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <Link href="/services" className="inline-flex items-center justify-center bg-foreground text-background hover:bg-accent hover:text-accent-foreground px-12 py-5 rounded-2xl font-black transition-all duration-500 gap-3 shadow-xl hover:-translate-y-1">
              Explore All Services
              <ArrowRight size={20} />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
