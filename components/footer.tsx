'use client';

import Link from 'next/link';
import { Mail, Phone, MapPin, Facebook, Instagram, Linkedin, Twitter, ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-foreground text-background pt-24 pb-12 relative overflow-hidden">
      {/* Decorative element */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 mb-20">
          {/* Brand & Mission */}
          <div className="lg:col-span-5">
            <Link href="/" className="flex items-center gap-3 group mb-8">
              <div className="w-12 h-12 bg-accent rounded-2xl flex items-center justify-center shadow-lg shadow-accent/20 transition-transform duration-500 group-hover:scale-110">
                <span className="text-white font-black text-xl">S</span>
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-black text-background tracking-tighter leading-none uppercase">Skatenne</span>
                <span className="text-[10px] font-bold text-accent tracking-[0.2em] leading-none mt-1">INVESTMENT LTD</span>
              </div>
            </Link>
            <p className="text-background/60 text-lg leading-relaxed mb-10 font-medium max-w-md">
              A legacy of engineering excellence. Delivering high-end construction and project management solutions across Nigeria since 2009.
            </p>
            <div className="flex gap-4">
              {[Twitter, Instagram, Linkedin, Facebook].map((Icon, i) => (
                <Link key={i} href="#" className="w-12 h-12 flex items-center justify-center rounded-2xl glass-dark hover:bg-accent hover:text-accent-foreground transition-all duration-300">
                  <Icon size={20} />
                </Link>
              ))}
            </div>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-2">
            <h4 className="font-black text-accent uppercase tracking-[0.2em] text-xs mb-8">Navigation</h4>
            <div className="space-y-4">
              {['Services', 'Projects', 'About', 'Testimonials', 'Contact'].map((item) => (
                <Link
                  key={item}
                  href={`/${item.toLowerCase()}`}
                  className="group flex items-center gap-2 text-background/70 hover:text-accent transition-colors font-bold text-sm"
                >
                  {item}
                  <ArrowUpRight size={14} className="opacity-0 -translate-y-1 translate-x-1 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all" />
                </Link>
              ))}
            </div>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-5">
            <h4 className="font-black text-accent uppercase tracking-[0.2em] text-xs mb-8">Get In Touch</h4>
            <div className="grid sm:grid-cols-2 gap-8">
              <div className="space-y-6">
                <a href="tel:+2348034179960" className="flex items-center gap-4 group">
                  <div className="w-10 h-10 flex items-center justify-center rounded-xl glass-dark group-hover:bg-accent/20 transition-colors">
                    <Phone size={18} className="text-accent" />
                  </div>
                  <div>
                    <p className="text-[10px] font-black text-accent uppercase tracking-widest leading-none mb-1">Call Us</p>
                    <p className="text-sm font-bold group-hover:text-accent transition-colors">+234 803 417 9960</p>
                  </div>
                </a>
                <a href="mailto:info@skatenne.com" className="flex items-center gap-4 group">
                  <div className="w-10 h-10 flex items-center justify-center rounded-xl glass-dark group-hover:bg-accent/20 transition-colors">
                    <Mail size={18} className="text-accent" />
                  </div>
                  <div>
                    <p className="text-[10px] font-black text-accent uppercase tracking-widest leading-none mb-1">Email</p>
                    <p className="text-sm font-bold group-hover:text-accent transition-colors">info@skatenne.com</p>
                  </div>
                </a>
              </div>
              <div className="flex items-center gap-4 group">
                <div className="w-10 h-10 flex items-center justify-center rounded-xl glass-dark">
                  <MapPin size={18} className="text-accent" />
                </div>
                <div>
                  <p className="text-[10px] font-black text-accent uppercase tracking-widest leading-none mb-1">Office</p>
                  <p className="text-sm font-bold leading-relaxed">Lekki Phase 1,<br />Lagos, Nigeria</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="text-background/40 text-xs font-bold uppercase tracking-widest">
            &copy; {currentYear} Skatenne Investment Ltd. All rights reserved.
          </p>
          <div className="flex gap-8">
            <Link href="#" className="text-background/40 hover:text-accent transition-colors text-xs font-bold uppercase tracking-widest">Privacy Policy</Link>
            <Link href="#" className="text-background/40 hover:text-accent transition-colors text-xs font-bold uppercase tracking-widest">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
