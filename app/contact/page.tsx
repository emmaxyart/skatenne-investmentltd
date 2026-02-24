'use client';

import React, { useState } from "react"
import Header from '@/components/header';
import Footer from '@/components/footer';
import { Mail, Phone, MapPin, Clock, Send, ArrowRight, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Contact() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form data:', formData);
    setSubmitted(true);
    setFormData({
      fullName: '',
      email: '',
      phone: '',
      service: '',
      message: ''
    });
    setTimeout(() => setSubmitted(false), 5000);
  };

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

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      <main className="flex-grow pt-24">
        {/* Hero Section */}
        <section className="relative py-20 md:py-32 overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl pointer-events-none">
            <div className="absolute top-[-10%] left-[-5%] w-[500px] h-[500px] bg-accent/10 rounded-full blur-[120px] animate-pulse-slow" />
            <div className="absolute bottom-[0%] right-[-5%] w-[400px] h-[400px] bg-primary/5 rounded-full blur-[100px]" />
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className="text-accent font-bold text-xs md:text-sm tracking-[0.2em] uppercase mb-4 block">Let's Connect</span>
              <h1 className="text-5xl md:text-8xl font-black text-foreground mb-8 tracking-tighter leading-tight uppercase">
                Contact <span className="text-accent">Us.</span>
              </h1>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto font-medium leading-relaxed">
                Ready to start your next landmark project? We're here to turn your architectural vision into reality.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Contact Grid Section */}
        <section className="py-20 md:py-32 bg-background relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid lg:grid-cols-12 gap-16 lg:gap-24">
              {/* Contact Info */}
              <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="lg:col-span-5 space-y-8"
              >
                <motion.div variants={itemVariants} className="space-y-4">
                  <h2 className="text-4xl font-black uppercase tracking-tighter">Get in <span className="text-accent">Touch.</span></h2>
                  <p className="text-muted-foreground font-medium leading-relaxed">
                    Our team of engineering experts is ready to discuss your requirements and provide sophisticated solutions.
                  </p>
                </motion.div>

                <div className="grid gap-6">
                  {/* Phone Item */}
                  <motion.div variants={itemVariants} className="group flex items-start gap-6 p-8 rounded-[2rem] glass border border-border/50 hover:border-accent/30 transition-all duration-500">
                    <div className="w-14 h-14 rounded-2xl bg-accent/10 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-500">
                      <Phone className="text-accent" size={24} />
                    </div>
                    <div>
                      <p className="text-[10px] font-black text-accent uppercase tracking-[0.2em] mb-2">Call Us</p>
                      <a href="tel:+2348034179960" className="text-lg font-black block hover:text-accent transition-colors">+234 803 417 9960</a>
                      <a href="tel:+2348028020376" className="text-lg font-black block hover:text-accent transition-colors">+234 802 802 0376</a>
                    </div>
                  </motion.div>

                  {/* Email Item */}
                  <motion.div variants={itemVariants} className="group flex items-start gap-6 p-8 rounded-[2rem] glass border border-border/50 hover:border-accent/30 transition-all duration-500">
                    <div className="w-14 h-14 rounded-2xl bg-accent/10 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-500">
                      <Mail className="text-accent" size={24} />
                    </div>
                    <div>
                      <p className="text-[10px] font-black text-accent uppercase tracking-[0.2em] mb-2">Email Us</p>
                      <a href="mailto:info@skatenne.com" className="text-lg font-black block hover:text-accent transition-colors break-all">info@skatenne.com</a>
                    </div>
                  </motion.div>

                  {/* Location Item */}
                  <motion.div variants={itemVariants} className="group flex items-start gap-6 p-8 rounded-[2rem] glass border border-border/50 hover:border-accent/30 transition-all duration-500">
                    <div className="w-14 h-14 rounded-2xl bg-accent/10 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-500">
                      <MapPin className="text-accent" size={24} />
                    </div>
                    <div>
                      <p className="text-[10px] font-black text-accent uppercase tracking-[0.2em] mb-2">Our Office</p>
                      <p className="text-lg font-black leading-tight">Lekki Gardens Estate Phase 3, Lekki, Lagos.</p>
                    </div>
                  </motion.div>
                </div>

                {/* Social Links placeholder or additional info */}
                <motion.div variants={itemVariants} className="p-8 rounded-[2rem] bg-foreground text-background overflow-hidden relative group">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-accent/20 rounded-full blur-2xl -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-1000" />
                  <div className="relative z-10">
                    <p className="text-[10px] font-black uppercase tracking-[0.2em] text-accent mb-4">Business Hours</p>
                    <div className="space-y-2">
                      <div className="flex justify-between font-bold text-sm">
                        <span className="opacity-60">Mon - Fri:</span>
                        <span className="uppercase">8:00 AM - 6:00 PM</span>
                      </div>
                      <div className="flex justify-between font-bold text-sm">
                        <span className="opacity-60">Saturday:</span>
                        <span className="uppercase">9:00 AM - 3:00 PM</span>
                      </div>
                      <div className="flex justify-between font-bold text-sm">
                        <span className="opacity-60">Sunday:</span>
                        <span className="uppercase">Closed</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </motion.div>

              {/* Contact Form */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="lg:col-span-7"
              >
                <div className="p-10 md:p-14 rounded-[3rem] glass border border-border overflow-hidden relative">
                  <AnimatePresence>
                    {submitted && (
                      <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        className="absolute inset-0 z-20 bg-background/95 flex flex-col items-center justify-center text-center p-12 backdrop-blur-md"
                      >
                        <div className="w-20 h-20 bg-accent/20 rounded-full flex items-center justify-center mb-8">
                          <CheckCircle2 size={40} className="text-accent" />
                        </div>
                        <h3 className="text-3xl font-black uppercase mb-4 tracking-tighter">Message Sent!</h3>
                        <p className="text-lg text-muted-foreground font-medium mb-10 max-w-sm">We've received your inquiry and will get back to you within 24 hours.</p>
                        <button
                          onClick={() => setSubmitted(false)}
                          className="px-10 py-4 rounded-2xl bg-foreground text-background font-black uppercase tracking-widest text-sm hover:bg-accent hover:text-accent-foreground transition-all duration-300"
                        >
                          Send Another Message
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <h3 className="text-3xl font-black uppercase mb-10 tracking-tighter underline underline-offset-8 decoration-accent/30">Send a <span className="text-accent">Inquiry.</span></h3>

                  <form onSubmit={handleSubmit} className="space-y-8">
                    <div className="grid md:grid-cols-2 gap-8">
                      <div className="space-y-3">
                        <label className="text-[10px] font-black text-accent uppercase tracking-widest ml-1">Full Name</label>
                        <input
                          type="text"
                          name="fullName"
                          value={formData.fullName}
                          onChange={handleChange}
                          required
                          className="w-full px-6 py-4 rounded-2xl bg-background border border-border/50 focus:border-accent focus:ring-4 focus:ring-accent/10 transition-all font-bold placeholder:opacity-30 outline-none"
                          placeholder=""
                        />
                      </div>
                      <div className="space-y-3">
                        <label className="text-[10px] font-black text-accent uppercase tracking-widest ml-1">Email Address</label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          className="w-full px-6 py-4 rounded-2xl bg-background border border-border/50 focus:border-accent focus:ring-4 focus:ring-accent/10 transition-all font-bold placeholder:opacity-30 outline-none"
                          placeholder=""
                        />
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-8">
                      <div className="space-y-3">
                        <label className="text-[10px] font-black text-accent uppercase tracking-widest ml-1">Phone Number</label>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          required
                          className="w-full px-6 py-4 rounded-2xl bg-background border border-border/50 focus:border-accent focus:ring-4 focus:ring-accent/10 transition-all font-bold placeholder:opacity-30 outline-none"
                          placeholder=""
                        />
                      </div>
                      <div className="space-y-3">
                        <label className="text-[10px] font-black text-accent uppercase tracking-widest ml-1">Service Required</label>
                        <select
                          name="service"
                          value={formData.service}
                          onChange={handleChange}
                          required
                          className="w-full px-6 py-4 rounded-2xl bg-background border border-border/50 focus:border-accent focus:ring-4 focus:ring-accent/10 transition-all font-bold placeholder:opacity-30 outline-none appearance-none"
                        >
                          <option value="">SELECT A SERVICE</option>
                          <option value="Building & Construction">BUILDING & CONSTRUCTION</option>
                          <option value="Waterproofing">WATERPROOFING</option>
                          <option value="Wall Cladding">WALL CLADDING</option>
                          <option value="Project Management">PROJECT MANAGEMENT</option>
                        </select>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <label className="text-[10px] font-black text-accent uppercase tracking-widest ml-1">Your Message</label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows={6}
                        className="w-full px-6 py-4 rounded-3xl bg-background border border-border/50 focus:border-accent focus:ring-4 focus:ring-accent/10 transition-all font-bold placeholder:opacity-30 outline-none resize-none"
                        placeholder="TELL US ABOUT YOUR VISION..."
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-accent text-accent-foreground py-6 rounded-2xl font-black uppercase tracking-widest flex items-center justify-center gap-3 shadow-2xl shadow-accent/20 hover:shadow-accent/40 hover:-translate-y-1 active:translate-y-0 transition-all duration-300"
                    >
                      Request a Consultation
                      <Send size={18} />
                    </button>
                  </form>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* CTA Area */}
        <section className="py-24 md:py-32 relative overflow-hidden bg-foreground">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-accent/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-7xl font-black text-background mb-8 tracking-tighter uppercase">Visit Our <br /><span className="text-accent">Headquarters.</span></h2>
              <p className="text-xl text-background/60 mb-12 max-w-2xl mx-auto font-medium leading-relaxed">Located in the heart of Lekki, Lagos. Experience the excellence first-hand.</p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                <a href="https://maps.google.com" target="_blank" className="inline-flex items-center justify-center bg-background text-foreground px-12 py-5 rounded-2xl font-black uppercase tracking-widest transition-all duration-500 gap-3 shadow-2xl hover:bg-accent hover:text-accent-foreground hover:-translate-y-1">
                  Get Directions
                  <ArrowRight size={20} />
                </a>
              </div>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
