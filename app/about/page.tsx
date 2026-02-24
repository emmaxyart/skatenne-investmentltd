'use client';

import Header from '@/components/header';
import Footer from '@/components/footer';
import { Award, Target, Heart, Shield, Zap, TrendingUp, Users, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import Link from 'next/link';

const teamMembers = [
  {
    name: 'Stephen Okoronkwo',
    title: 'Managing Director / CEO',
    bio: 'Visionary leader with extensive experience in construction management and business development.',
    initial: 'S'
  },
  {
    name: 'Francis Maduka',
    title: 'Project Manager',
    bio: 'Skilled project coordinator ensuring timely delivery and quality execution of all projects.',
    initial: 'F'
  },
  {
    name: 'Katherine Ude',
    title: 'Admin Director',
    bio: 'Operations expert managing administrative and logistical aspects with precision.',
    initial: 'K'
  }
];

const values = [
  {
    icon: Award,
    title: 'Quality',
    description: 'Delivering excellence in every aspect of construction with premium materials and expert craftsmanship.',
    color: 'text-blue-500'
  },
  {
    icon: Shield,
    title: 'Integrity',
    description: 'Building trust through transparent communication, honest dealings, and ethical practices.',
    color: 'text-emerald-500'
  },
  {
    icon: Zap,
    title: 'Agility',
    description: 'Respecting deadlines and ensuring projects are completed on schedule without compromising quality.',
    color: 'text-amber-500'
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

export default function About() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      <main className="flex-grow pt-24">
        {/* Hero Section */}
        <section className="relative py-20 md:py-40 overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl pointer-events-none">
            <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-accent/10 rounded-full blur-[120px] animate-pulse-slow" />
            <div className="absolute bottom-[0%] right-[-10%] w-[400px] h-[400px] bg-primary/5 rounded-full blur-[100px]" />
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className="text-accent font-bold text-xs md:text-sm tracking-[0.2em] uppercase mb-4 block">Our Story</span>
              <h1 className="text-5xl md:text-8xl font-black text-foreground mb-8 tracking-tighter leading-tight uppercase">
                Building a <span className="text-accent">Legacy.</span>
              </h1>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto font-medium leading-relaxed">
                Over 15 years of engineering excellence, delivering sophisticated construction solutions that redefine Nigeria's architectural landscape.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Content Section */}
        <section className="py-20 md:py-32 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-20 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              >
                <h2 className="text-4xl md:text-6xl font-black text-foreground mb-8 tracking-tighter uppercase">Who <span className="text-accent">We Are.</span></h2>
                <div className="space-y-6">
                  <p className="text-xl text-foreground font-bold leading-relaxed">
                    Skatenne Investment Ltd is a premier construction firm based in Lagos, Nigeria. We specialize in high-end residential and commercial projects.
                  </p>
                  <p className="text-lg text-muted-foreground font-medium leading-relaxed">
                    Our commitment to precision engineering and architectural integrity has led to the successful delivery of over 30 landmark projects. We blend traditional craftsmanship with modern technology to create enduring structures.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-8 mt-12">
                  <div className="p-6 rounded-3xl glass border border-border/50">
                    <div className="flex items-center gap-3 text-accent mb-2">
                      <TrendingUp size={20} />
                      <span className="text-[10px] font-black uppercase tracking-widest">Experience</span>
                    </div>
                    <p className="text-3xl font-black">15+</p>
                    <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest mt-1">Years of Mastery</p>
                  </div>
                  <div className="p-6 rounded-3xl glass border border-border/50">
                    <div className="flex items-center gap-3 text-accent mb-2">
                      <Users size={20} />
                      <span className="text-[10px] font-black uppercase tracking-widest">Team</span>
                    </div>
                    <p className="text-3xl font-black">50+</p>
                    <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest mt-1">Global Experts</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="relative aspect-square"
              >
                <div className="absolute inset-0 bg-accent/20 rounded-[4rem] rotate-3 scale-95" />
                <div className="absolute inset-0 glass border border-border/50 rounded-[4rem] overflow-hidden flex items-center justify-center">
                  <div className="text-center p-12">
                    <div className="w-24 h-24 bg-accent rounded-3xl flex items-center justify-center mb-8 mx-auto shadow-2xl shadow-accent/40">
                      <Target className="w-12 h-12 text-white" />
                    </div>
                    <h3 className="text-3xl font-black uppercase mb-4 tracking-tighter">Our Core Mission</h3>
                    <p className="text-lg text-muted-foreground font-medium leading-relaxed">
                      "To set the standard for architectural excellence in West Africa through unwavering commitment to quality and innovation."
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Core Values */}
        <section className="py-24 md:py-32 bg-secondary/30 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-20">
              <span className="text-accent font-bold text-xs tracking-[0.2em] uppercase mb-4 block">Our DNA</span>
              <h2 className="text-4xl md:text-6xl font-black text-foreground tracking-tighter uppercase underline decoration-accent/30 underline-offset-8">Core Values.</h2>
            </div>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid md:grid-cols-3 gap-10"
            >
              {values.map((value, index) => {
                const Icon = value.icon;
                return (
                  <motion.div
                    key={index}
                    variants={itemVariants}
                    className="p-10 rounded-[2.5rem] glass border border-border/80 hover:border-accent/40 shadow-xl shadow-foreground/5 hover:shadow-accent/5 transition-all duration-500 group"
                  >
                    <div className={`w-16 h-16 rounded-2xl bg-foreground/5 flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-500`}>
                      <Icon className={`w-8 h-8 ${value.color}`} />
                    </div>
                    <h3 className="text-2xl font-black uppercase mb-4 tracking-tight group-hover:text-accent transition-colors">
                      {value.title}
                    </h3>
                    <p className="text-muted-foreground font-medium leading-relaxed">
                      {value.description}
                    </p>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </section>

        {/* Leadership */}
        <section className="py-24 md:py-32 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-20">
              <span className="text-accent font-bold text-xs tracking-[0.2em] uppercase mb-4 block">Our Minds</span>
              <h2 className="text-4xl md:text-6xl font-black text-foreground tracking-tighter uppercase">Leadership <span className="text-accent">Team.</span></h2>
            </div>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid md:grid-cols-3 gap-10"
            >
              {teamMembers.map((member, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="group relative p-10 rounded-[3rem] glass border border-border/50 text-center hover:bg-card hover:border-accent/30 transition-all duration-500"
                >
                  <div className="w-24 h-24 bg-foreground rounded-[2rem] mx-auto mb-8 flex items-center justify-center shadow-2xl transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-3">
                    <span className="text-3xl font-black text-background">{member.initial}</span>
                  </div>
                  <h3 className="text-2xl font-black uppercase leading-none mb-2">{member.name}</h3>
                  <p className="text-accent text-[10px] font-black uppercase tracking-[0.2em] mb-6 block leading-none">{member.title}</p>
                  <p className="text-muted-foreground text-sm font-medium leading-relaxed">{member.bio}</p>
                </motion.div>
              ))}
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
              <h2 className="text-4xl md:text-7xl font-black text-background mb-8 tracking-tighter uppercase">Ready for Your <br /><span className="text-accent">Vision?</span></h2>
              <p className="text-xl text-background/60 mb-12 max-w-2xl mx-auto font-medium leading-relaxed">Let's build a masterpiece together. Excellence is just a conversation away.</p>
              <Link href="/contact" className="inline-flex items-center justify-center bg-accent text-accent-foreground px-12 py-5 rounded-2xl font-black transition-all duration-500 gap-3 shadow-2xl hover:shadow-accent/40 hover:-translate-y-1">
                Consult With Us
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
