'use client';

import Header from '@/components/header';
import Footer from '@/components/footer';
import { Hammer, Droplets, Paintbrush, Layers, Wrench, ClipboardList, CheckCircle2, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { motion } from 'framer-motion';

const servicesData = [
  {
    icon: Hammer,
    title: 'Building & Construction',
    description: 'We provide end-to-end building construction services for residential and commercial projects. From foundation to completion, we ensure structural integrity, durability, and compliance with industry standards. Our team utilizes modern techniques and quality materials to deliver excellence.',
    features: ['Residential Projects', 'Commercial Projects', 'Structural Engineering', 'Compliance & Safety'],
    color: 'bg-primary/10 text-primary'
  },
  {
    icon: Droplets,
    title: 'Waterproofing Installation',
    description: 'Our professional waterproofing solutions protect buildings from leaks, moisture damage, and long-term structural issues, ensuring durability and peace of mind. We use premium waterproofing materials and proven methods to safeguard your investment.',
    features: ['Roof Waterproofing', 'Foundation Protection', 'Basement Sealing', 'Moisture Control'],
    color: 'bg-secondary/10 text-secondary'
  },
  {
    icon: Paintbrush,
    title: 'Wall Cladding',
    description: 'Enhance the appearance and protection of your building with modern wall cladding solutions designed for aesthetics and weather resistance. Our cladding systems provide both visual appeal and structural protection.',
    features: ['Exterior Cladding', 'Interior Finishes', 'Weather Resistant', 'Design Consultation'],
    color: 'bg-primary/10 text-primary'
  },
  {
    icon: Layers,
    title: 'Tiles Installation',
    description: 'We deliver precise and durable tile installation for floors and walls, combining functionality with elegant design. Our expert technicians ensure perfect alignment and lasting results.',
    features: ['Ceramic Tiles', 'Porcelain Tiles', 'Natural Stone', 'Custom Designs'],
    color: 'bg-secondary/10 text-secondary'
  },
  {
    icon: Wrench,
    title: 'Building Finishing Services',
    description: 'Our finishing services add value and beauty to buildings, ensuring clean, modern, and professional results. We handle every detail from paint to fixtures to create stunning interiors and exteriors.',
    features: ['Interior Finishing', 'Exterior Finishes', 'Paint & Coatings', 'Fixture Installation'],
    color: 'bg-primary/10 text-primary'
  },
  {
    icon: ClipboardList,
    title: 'Project Management',
    description: 'We manage construction projects efficiently from planning to execution, ensuring quality control, cost efficiency, and timely delivery. Our experienced team coordinates every aspect of your project.',
    features: ['Project Planning', 'Quality Control', 'Budget Management', 'Timeline Coordination'],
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

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.6,
      ease: [0.16, 1, 0.3, 1] as any,
    },
  },
};

export default function Services() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      <main className="flex-grow pt-24">
        {/* Hero Section */}
        <section className="relative py-20 md:py-32 overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl pointer-events-none">
            <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-accent/10 rounded-full blur-[120px] animate-pulse-slow" />
            <div className="absolute bottom-[0%] left-[-5%] w-[400px] h-[400px] bg-primary/5 rounded-full blur-[100px]" />
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className="text-accent font-bold text-xs md:text-sm tracking-[0.2em] uppercase mb-4 block">Our Expertise</span>
              <h1 className="text-5xl md:text-8xl font-black text-foreground mb-8 tracking-tighter leading-tight">
                Our <span className="text-accent">Services.</span>
              </h1>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto font-medium leading-relaxed">
                We deliver high-end construction, finishing, and project management solutions tailored to visionary projects across Nigeria.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Services Grid */}
        <section className="py-20 md:py-32 bg-background relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {servicesData.map((service, index) => {
                const Icon = service.icon;
                return (
                  <motion.div
                    key={index}
                    variants={itemVariants}
                    className="group p-10 rounded-[2.5rem] glass hover:bg-card border border-border/80 hover:border-accent/50 transition-all duration-500 hover:shadow-2xl hover:shadow-accent/5 relative overflow-hidden"
                  >
                    <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-700" />

                    <div className={`w-16 h-16 ${service.color} rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-500`}>
                      <Icon className="w-8 h-8" />
                    </div>

                    <h3 className="text-2xl font-black text-foreground mb-4 group-hover:text-accent transition-colors tracking-tight">
                      {service.title}
                    </h3>
                    <p className="text-muted-foreground text-base leading-relaxed font-medium mb-8">
                      {service.description}
                    </p>

                    <div className="space-y-3 mb-10 pb-6 border-b border-border/50">
                      {service.features.map((feature, idx) => (
                        <div key={idx} className="flex items-center gap-3">
                          <CheckCircle2 size={16} className="text-accent" />
                          <span className="text-sm font-bold text-foreground/80 tracking-tight">{feature}</span>
                        </div>
                      ))}
                    </div>

                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-2 text-sm font-bold text-accent uppercase tracking-widest group/link"
                    >
                      Enquire Now
                      <ArrowRight size={16} className="group-hover/link:translate-x-1 transition-transform" />
                    </Link>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 md:py-32 relative overflow-hidden">
          <div className="absolute inset-0 bg-foreground" />
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-accent/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-7xl font-black text-background mb-8 tracking-tighter">Ready to Build Your <br /><span className="text-accent">Masterpiece?</span></h2>
              <p className="text-xl text-background/60 mb-12 max-w-2xl mx-auto font-medium leading-relaxed">Let's discuss your vision and turn it into architectural reality.</p>
              <Link href="/contact" className="inline-flex items-center justify-center bg-accent text-accent-foreground px-12 py-5 rounded-2xl font-black transition-all duration-500 gap-3 shadow-2xl hover:shadow-accent/40 hover:-translate-y-1">
                Request a Consultation
                <ArrowRight size={20} />
              </Link>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
