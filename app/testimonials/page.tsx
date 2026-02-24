'use client';

import Header from '@/components/header';
import Footer from '@/components/footer';
import { Star, ArrowRight, Quote, Trophy, Users, Clock, ThumbsUp } from 'lucide-react';
import { motion } from 'framer-motion';
import Link from 'next/link';

const testimonials = [
  {
    name: 'Adekunle Johnson',
    title: 'Property Developer',
    content: 'Skatenne Investment Ltd delivered our project on time with excellent quality. Their professionalism and attention to detail was outstanding. Highly recommended!',
    rating: 5,
    project: 'Residential Complex - Lekki'
  },
  {
    name: 'Chioma Okafor',
    title: 'Business Owner',
    content: 'Professional team with great attention to detail. They communicated every step of the project and ensured everything was perfect. Great value for money.',
    rating: 5,
    project: 'Commercial Office - VI'
  },
  {
    name: 'David Mensah',
    title: 'Real Estate Manager',
    content: 'Working with Skatenne was seamless. From planning to execution, they managed everything professionally. Our clients were impressed with the finished product.',
    rating: 5,
    project: 'Mixed-Use Development'
  },
  {
    name: 'Amara Njoku',
    title: 'Facilities Manager',
    content: 'The quality of workmanship exceeded our expectations. The team was reliable, punctual, and maintained high safety standards throughout the project.',
    rating: 5,
    project: 'Building Renovation'
  },
  {
    name: 'Tunde Adeyemi',
    title: 'Construction Manager',
    content: 'Skatenne Investment brought innovation and expertise to our project. Their project management skills kept everything on track and within budget.',
    rating: 5,
    project: 'Commercial Hub - Ajah'
  },
  {
    name: 'Stella Okoro',
    title: 'Property Investor',
    content: 'Outstanding service from start to finish. The team understood our vision and delivered exactly what we wanted. Would definitely work with them again.',
    rating: 5,
    project: 'Waterfront Estate'
  }
];

const stats = [
  { label: 'Projects Completed', value: '30+', icon: Trophy },
  { label: 'Satisfied Clients', value: '100%', icon: Users },
  { label: 'Years Experience', value: '15+', icon: Clock },
  { label: 'Average Rating', value: '5★', icon: ThumbsUp },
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

export default function Testimonials() {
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
              <span className="text-accent font-bold text-xs md:text-sm tracking-[0.2em] uppercase mb-4 block">Voices of Success</span>
              <h1 className="text-5xl md:text-8xl font-black text-foreground mb-8 tracking-tighter leading-tight uppercase">
                Client <span className="text-accent">Words.</span>
              </h1>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto font-medium leading-relaxed">
                Our reputation is built on the satisfaction of our partners. Hear from the visionaries we've collaborated with.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-12 bg-background relative z-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="text-center p-6 rounded-[2rem] glass border border-border/50"
                >
                  <stat.icon className="w-6 h-6 text-accent mx-auto mb-4" />
                  <p className="text-3xl font-black mb-1">{stat.value}</p>
                  <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials Grid */}
        <section className="py-20 md:py-32 bg-background relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-10"
            >
              {testimonials.map((testimonial, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="group relative p-10 rounded-[2.5rem] glass border border-border/80 hover:border-accent/40 shadow-xl shadow-foreground/5 hover:shadow-accent/10 transition-all duration-500"
                >
                  <Quote className="absolute top-8 right-10 w-12 h-12 text-accent/10 group-hover:text-accent/20 transition-colors" />

                  <div className="flex gap-1 mb-8">
                    {Array.from({ length: testimonial.rating }).map((_, i) => (
                      <Star key={i} size={14} className="fill-accent text-accent" />
                    ))}
                  </div>

                  <p className="text-foreground text-lg leading-relaxed font-medium mb-10">
                    "{testimonial.content}"
                  </p>

                  <div className="pt-8 border-t border-border/50">
                    <p className="text-xl font-black uppercase leading-none mb-2 group-hover:text-accent transition-colors">{testimonial.name}</p>
                    <p className="text-accent text-[10px] font-black uppercase tracking-[0.2em] mb-4 leading-none">{testimonial.title}</p>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <span className="text-[10px] font-bold uppercase tracking-widest">{testimonial.project}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 md:py-32 relative overflow-hidden mt-20">
          <div className="absolute inset-0 bg-foreground" />
          <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-accent/10 rounded-full blur-[120px] -translate-y-1/2 -translate-x-1/2" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-7xl font-black text-background mb-8 tracking-tighter uppercase">Be Our Next <br /><span className="text-accent">Success Story.</span></h2>
              <p className="text-xl text-background/60 mb-12 max-w-2xl mx-auto font-medium leading-relaxed">Experience the gold standard in construction and structural engineering.</p>
              <Link href="/contact" className="inline-flex items-center justify-center bg-accent text-accent-foreground px-12 py-5 rounded-2xl font-black transition-all duration-500 gap-3 shadow-2xl hover:shadow-accent/40 hover:-translate-y-1">
                Start Your Project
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
