'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
  { name: 'Services', href: '/services' },
  { name: 'Projects', href: '/projects' },
  { name: 'About', href: '/about' },
  { name: 'Testimonials', href: '/testimonials' },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'py-4 bg-primary/95 backdrop-blur-md shadow-lg text-white' : 'py-6 bg-transparent'
        }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <Link href="/" className="flex items-center gap-3 group">
            <div className={`w-12 h-12 bg-accent rounded-2xl flex items-center justify-center shadow-lg shadow-accent/20 group-hover:scale-110 transition-transform duration-500`}>
              <span className={`font-black text-xl ${scrolled ? 'text-white' : 'text-white'}`}>S</span>
            </div>
            <div className="flex flex-col">
              <span className={`text-xl font-black tracking-tighter leading-none uppercase ${scrolled ? 'text-white' : 'text-foreground'}`}>Skatenne</span>
              <span className={`text-[10px] font-bold tracking-[0.2em] leading-none mt-1 ${scrolled ? 'text-white/80' : 'text-accent'}`}>INVESTMENT LTD</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={`relative px-5 py-2 rounded-xl text-sm font-bold transition-all duration-300 hover:text-accent group ${pathname === link.href ? 'text-accent' : (scrolled ? 'text-white/80' : 'text-foreground/70')
                  }`}
              >
                {link.name}
                {pathname === link.href && (
                  <motion.div
                    layoutId="activeNav"
                    className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 bg-accent rounded-full"
                  />
                )}
              </Link>
            ))}
            <Link
              href="/contact"
              className={`ml-4 px-7 py-3 rounded-xl text-sm font-black transition-all duration-500 shadow-xl hover:-translate-y-0.5 flex items-center gap-2 ${scrolled
                ? 'bg-white text-primary hover:bg-white/90 shadow-white/10'
                : 'bg-foreground text-background hover:bg-accent hover:text-accent-foreground shadow-foreground/5 hover:shadow-accent/20'
                }`}
            >
              Get Started
              <ArrowRight size={16} />
            </Link>
          </div>

          {/* Mobile Navigation Toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden w-12 h-12 flex items-center justify-center rounded-2xl glass border border-border/50 text-foreground transition-all"
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0, y: -20 }}
              animate={{ opacity: 1, height: 'auto', y: 0 }}
              exit={{ opacity: 0, height: 0, y: -20 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="md:hidden mt-6 overflow-hidden rounded-[2rem] glass border border-border/100 p-6 space-y-2 shadow-2xl"
            >
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={`block py-4 px-6 rounded-2xl text-lg font-bold transition-all ${pathname === link.href ? 'bg-accent/10 text-accent' : 'text-foreground/80 hover:bg-muted'
                    }`}
                >
                  {link.name}
                </Link>
              ))}
              <Link
                href="/contact"
                onClick={() => setIsOpen(false)}
                className="block w-full mt-6 bg-accent text-accent-foreground px-8 py-5 rounded-2xl font-black text-center shadow-xl shadow-accent/25 transition-all text-lg"
              >
                Contact Us
              </Link>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
