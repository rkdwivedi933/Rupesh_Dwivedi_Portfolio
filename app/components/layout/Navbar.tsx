'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, Variants, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

interface NavigationLink {
  id: string;
  label: string;
  href: string;
}

const Navbar: React.FC = () => {
  const pathname = usePathname();

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('home');

  const navigationLinks: NavigationLink[] = [
    { id: 'home', label: 'Home', href: '/' },
    { id: 'about', label: 'About', href: '/#about' },
    { id: 'services', label: 'Services', href: '/#services' },
    { id: 'projects', label: 'Projects', href: '/#projects' },
    { id: 'contact', label: 'Contact', href: '/#contact' },
  ];

  /* ---------------- SCROLL BG EFFECT ---------------- */
  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* ---------------- SCROLL SPY (ACTIVE LINK) ---------------- */
  useEffect(() => {
    if (pathname !== '/') return;

    const sections = navigationLinks
      .map((l) => document.getElementById(l.id))
      .filter(Boolean) as HTMLElement[];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        rootMargin: '-40% 0px -50% 0px',
        threshold: 0.1,
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, [pathname]);

  /* ---------------- CLOSE MOBILE ON ROUTE ---------------- */
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  /* ---------------- BODY SCROLL LOCK ---------------- */
  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? 'hidden' : 'unset';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMobileMenuOpen]);

  /* ---------------- ACTIVE LINK CHECK ---------------- */
  const isLinkActive = (link: NavigationLink) => {
    if (link.id === 'home') {
      return pathname === '/' && activeSection === 'home';
    }
    return activeSection === link.id;
  };

  /* ---------------- ANIMATIONS ---------------- */
  const navbarVariants: Variants = {
    hidden: { y: -80, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5 },
    },
  };

  const mobileMenuVariants: Variants = {
    closed: { opacity: 0, height: 0 },
    open: { opacity: 1, height: 'auto' },
  };

  const mobileItemVariants: Variants = {
    closed: { opacity: 0, x: -20 },
    open: (i: number) => ({
      opacity: 1,
      x: 0,
      transition: { delay: i * 0.07 },
    }),
  };

  return (
    <>
      <motion.nav
        variants={navbarVariants}
        initial="hidden"
        animate="visible"
        className={`fixed top-0 left-0 right-0 z-50 transition-all ${
          isScrolled
            ? 'bg-black/80 backdrop-blur-lg border-b border-white/10'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* LOGO */}
            <Link href="/" className="z-50">
              <motion.h1
                whileHover={{ scale: 1.05 }}
                className="text-2xl font-bold bg-linear-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent"
              >
                Rupesh.
              </motion.h1>
            </Link>

            {/* DESKTOP MENU */}
            <nav className="hidden md:flex gap-8">
              {navigationLinks.map((link) => {
                const active = isLinkActive(link);
                return (
                  <Link key={link.id} href={link.href} className="relative">
                    <span
                      className={`text-sm font-medium ${
                        active
                          ? 'text-emerald-400'
                          : 'text-gray-300 hover:text-white'
                      }`}
                    >
                      {link.label}
                    </span>

                    {active && (
                      <motion.div
                        layoutId="activeLink"
                        className="absolute -bottom-1 left-0 right-0 h-0.5 bg-linear-to-r from-emerald-400 to-cyan-400"
                      />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* MOBILE BUTTON */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 bg-white/10 rounded-lg z-50"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6 text-white" />
              ) : (
                <Menu className="w-6 h-6 text-white" />
              )}
            </button>
          </div>
        </div>

        {/* MOBILE MENU */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              variants={mobileMenuVariants}
              initial="closed"
              animate="open"
              exit="closed"
              className="md:hidden bg-black/95 border-t border-white/10"
            >
              <nav className="px-6 py-6 space-y-2">
                {navigationLinks.map((link, i) => {
                  const active = isLinkActive(link);
                  return (
                    <motion.div
                      key={link.id}
                      custom={i}
                      variants={mobileItemVariants}
                      initial="closed"
                      animate="open"
                      exit="closed"
                    >
                      <Link
                        href={link.href}
                        className={`block px-4 py-3 rounded-lg ${
                          active
                            ? 'bg-emerald-500/10 text-emerald-400'
                            : 'text-gray-300 hover:bg-white/5'
                        }`}
                      >
                        {link.label}
                      </Link>
                    </motion.div>
                  );
                })}
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* OVERLAY */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            className="fixed inset-0 bg-black/60 z-40 md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsMobileMenuOpen(false)}
          />
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
