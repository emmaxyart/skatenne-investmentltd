'use client';

import Header from '@/components/header';
import Footer from '@/components/footer';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Calendar, Tag, ArrowRight } from 'lucide-react';
import Link from 'next/link';

const projectsData = [
  {
    id: 1,
    title: 'Lekki Residential Complex',
    type: 'Residential',
    location: 'Lekki, Lagos',
    status: 'Completed',
    image: 'bg-gradient-to-br from-blue-500/20 to-indigo-900/40',
    description: 'Modern residential complex with 120 units featuring contemporary architecture and premium finishes.',
    year: 2023,
    highlight: 'Award Winning'
  },
  {
    id: 2,
    title: 'Victoria Island Commercial Hub',
    type: 'Commercial',
    location: 'VI, Lagos',
    status: 'Completed',
    image: 'bg-gradient-to-br from-slate-500/20 to-slate-900/40',
    description: 'State-of-the-art commercial office building with modern amenities and intelligent building systems.',
    year: 2023,
    highlight: 'Sustainable'
  },
  {
    id: 3,
    title: 'Ajah Mixed Development',
    type: 'Mixed-Use',
    location: 'Ajah, Lagos',
    status: 'Ongoing',
    image: 'bg-gradient-to-br from-amber-500/20 to-amber-900/40',
    description: 'Large-scale mixed-use development combining residential, retail, and office spaces.',
    year: 2024,
    highlight: 'In Progress'
  },
  {
    id: 4,
    title: 'Ikoyi Waterfront Estate',
    type: 'Residential',
    location: 'Ikoyi, Lagos',
    status: 'Completed',
    image: 'bg-gradient-to-br from-teal-500/20 to-teal-900/40',
    description: 'Luxury waterfront residential estate with premium finishes and exclusive amenities.',
    year: 2022,
    highlight: 'Luxury'
  },
  {
    id: 5,
    title: 'Bangui Shopping Centre',
    type: 'Commercial',
    location: 'Bangui, Lagos',
    status: 'Completed',
    image: 'bg-gradient-to-br from-purple-500/20 to-purple-900/40',
    description: 'Modern shopping mall with retail spaces, food court, and entertainment facilities.',
    year: 2023,
    highlight: 'Retail'
  },
  {
    id: 6,
    title: 'Oniru Estate Development',
    type: 'Residential',
    location: 'Oniru, Lagos',
    status: 'Ongoing',
    image: 'bg-gradient-to-br from-orange-500/20 to-orange-900/40',
    description: 'Contemporary residential development with smart home features and sustainable design.',
    year: 2024,
    highlight: 'Innovation'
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

export default function Projects() {
  const [filter, setFilter] = useState<string>('All');

  const filteredProjects = filter === 'All'
    ? projectsData
    : projectsData.filter(p => p.status === filter);

  const filterOptions = ['All', 'Completed', 'Ongoing'];

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      <main className="flex-grow pt-24">
        {/* Hero Section */}
        <section className="relative py-20 md:py-32 overflow-hidden">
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
              <span className="text-accent font-bold text-xs md:text-sm tracking-[0.2em] uppercase mb-4 block">Our Portfolio</span>
              <h1 className="text-5xl md:text-8xl font-black text-foreground mb-8 tracking-tighter leading-tight uppercase">
                Our <span className="text-accent">Projects.</span>
              </h1>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto font-medium leading-relaxed">
                A showcase of architectural brilliance and engineering mastery across Nigeria's landscape.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Filter Section */}
        <section className="py-12 bg-background relative z-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap gap-4 justify-center">
              {filterOptions.map((type) => (
                <button
                  key={type}
                  onClick={() => setFilter(type)}
                  className={`relative px-8 py-3 rounded-2xl font-black text-sm uppercase tracking-widest transition-all duration-300 ${filter === type
                    ? 'text-accent-foreground'
                    : 'text-foreground/60 hover:text-accent border border-border/50 hover:border-accent/30 glass'
                    }`}
                >
                  {filter === type && (
                    <motion.div
                      layoutId="activeFilter"
                      className="absolute inset-0 bg-accent rounded-2xl -z-10"
                      transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                    />
                  )}
                  {type}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Projects Grid */}
        <section className="py-20 md:py-32 bg-background relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              layout
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-10"
            >
              <AnimatePresence mode="popLayout">
                {filteredProjects.map((project) => (
                  <motion.div
                    key={project.id}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    className="group relative rounded-[2.5rem] overflow-hidden glass border border-border/80 hover:border-accent/50 transition-all duration-500 hover:shadow-2xl hover:shadow-accent/10"
                  >
                    {/* Project Image/Gradients */}
                    <div className={`relative h-72 ${project.image} overflow-hidden`}>
                      <div className="absolute inset-0 bg-foreground/10 group-hover:bg-transparent transition-colors duration-500" />
                      <div className="absolute top-6 right-6">
                        <span className="px-4 py-2 rounded-full glass-dark text-[10px] font-black uppercase tracking-[0.2em] text-background border border-white/20">
                          {project.highlight}
                        </span>
                      </div>
                      <div className="absolute bottom-6 left-6 flex items-center gap-2">
                        <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-[0.2em] shadow-lg ${project.status === 'Completed'
                          ? 'bg-emerald-500 text-white'
                          : 'bg-accent text-white'
                          }`}>
                          {project.status}
                        </span>
                      </div>
                    </div>

                    <div className="p-8 md:p-10">
                      <div className="mb-6">
                        <h3 className="text-2xl font-black text-foreground mb-2 group-hover:text-accent transition-colors tracking-tight leading-tight uppercase">
                          {project.title}
                        </h3>
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <MapPin size={14} className="text-accent" />
                          <p className="text-xs font-bold uppercase tracking-widest">{project.location}</p>
                        </div>
                      </div>

                      <p className="text-muted-foreground text-sm leading-relaxed mb-8 font-medium">
                        {project.description}
                      </p>

                      <div className="flex items-center justify-between pt-6 border-t border-border/50">
                        <div className="flex items-center gap-2 text-foreground/70">
                          <Tag size={14} className="text-accent" />
                          <span className="text-[10px] font-black uppercase tracking-widest">{project.type}</span>
                        </div>
                        <div className="flex items-center gap-2 text-accent">
                          <Calendar size={14} />
                          <span className="text-[10px] font-black uppercase tracking-widest">{project.year}</span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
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
              <h2 className="text-4xl md:text-7xl font-black text-background mb-8 tracking-tighter">Ready to Discuss Your <br /><span className="text-accent">Next Landmark?</span></h2>
              <p className="text-xl text-background/60 mb-12 max-w-2xl mx-auto font-medium leading-relaxed">Let's collaborate on your visionary project and set a new standard of excellence.</p>
              <Link href="/contact" className="inline-flex items-center justify-center bg-accent text-accent-foreground px-12 py-5 rounded-2xl font-black transition-all duration-500 gap-3 shadow-2xl hover:shadow-accent/40 hover:-translate-y-1">
                Start a Conversation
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
