'use client';

import React from 'react';
import Link from 'next/link';
import { motion, Variants } from 'framer-motion';
import { Github, Linkedin, Instagram, Twitter } from 'lucide-react';

interface NavigationLink {
  id: string;
  label: string;
  href: string;
}

interface SocialLink {
  id: string;
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  href: string;
}

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const navigationLinks: NavigationLink[] = [
    { id: 'home', label: 'Home', href: '/' },
    { id: 'about', label: 'About', href: '/#about' },
    { id: 'services', label: 'Services', href: '/#services' },
    { id: 'projects', label: 'Projects', href: '/#projects' },
    { id: 'contact', label: 'Contact', href: '/#contact' },
  ];

  const socialLinks: SocialLink[] = [
    {
      id: 'github',
      icon: Github,
      label: 'Github',
      href: 'https://github.com/rkdwivedi933',
    },
    {
      id: 'linkedin',
      icon: Linkedin,
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/rupesh-dwivedi-61b33130b/',
    },
    
  ];

  // Animation variants with proper TypeScript typing
  const containerVariants: Variants = {
    hidden: {
      opacity: 0,
    },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: {
      opacity: 0,
      y: 20,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.25, 0.46, 0.45, 0.94],
      },
    },
  };

  return (
    <footer className="relative bg-black border-t border-white/10 overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-linear-to-t from-emerald-500/5 to-transparent rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-linear-to-t from-cyan-500/5 to-transparent rounded-full blur-3xl" />
      </div>

      {/* Main Footer Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-12 sm:py-16 lg:py-20">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          variants={containerVariants}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-8"
        >
          {/* Left Section - Branding */}
          <motion.div variants={itemVariants} className="space-y-4">
            {/* Logo */}
            <Link
              href="/"
              className="inline-block group"
            >
              <h3 className="text-3xl font-bold bg-linear-to-r from-emerald-400 via-teal-400 to-cyan-500 bg-clip-text text-transparent group-hover:from-emerald-300 group-hover:via-teal-300 group-hover:to-cyan-400 transition-all duration-300">
                Rupesh.
              </h3>
            </Link>

            {/* Tagline */}
            <p className="text-sm text-gray-400 leading-relaxed max-w-xs">
              Building modern web experiences with React & Next.js
            </p>

            {/* Optional decorative element */}
            <div className="flex items-center gap-2 pt-2">
              <div className="h-px w-12 bg-linear-to-r from-emerald-500/50 to-transparent" />
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            </div>
          </motion.div>

          {/* Center Section - Navigation */}
          <motion.div
            variants={itemVariants}
            className="space-y-4 md:col-span-1 lg:col-span-1"
          >
            <h4 className="text-lg font-semibold text-white">Quick Links</h4>
            <nav className="flex flex-col sm:flex-row lg:flex-col gap-3 sm:gap-6 lg:gap-3">
              {navigationLinks.map((link) => (
                <Link
                  key={link.id}
                  href={link.href}
                  className="group inline-flex items-center gap-2 text-sm text-gray-400 hover:text-emerald-400 transition-colors duration-300"
                >
                  <span className="w-0 h-px bg-emerald-400 group-hover:w-4 transition-all duration-300" />
                  {link.label}
                </Link>
              ))}
            </nav>
          </motion.div>

          {/* Right Section - Social Links */}
          <motion.div
            variants={itemVariants}
            className="space-y-4 md:col-span-2 lg:col-span-1"
          >
            <h4 className="text-lg font-semibold text-white">Follow Me</h4>
            <div className="flex gap-3">
              {socialLinks.map((social) => {
                const IconComponent = social.icon;

                return (
                  <motion.a
                    key={social.id}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className="group relative inline-flex items-center justify-center w-11 h-11 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10 text-gray-400 hover:text-white hover:border-emerald-500/50 hover:bg-emerald-500/10 transition-all duration-300"
                  >
                    <IconComponent className="w-5 h-5" />

                    {/* Hover glow effect */}
                    <div className="absolute inset-0 rounded-xl bg-linear-to-br from-emerald-500/0 to-teal-500/0 opacity-0 group-hover:opacity-20 blur transition-opacity duration-300 -z-10" />
                  </motion.a>
                );
              })}
            </div>

            {/* Optional: Contact email */}
            <div className="pt-4">
              <a
                href="mailto:hello@rupeshdwivedi.com"
                className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-emerald-400 transition-colors duration-300"
              >
                <span>rupeshdwivedi92@gmail.com</span>
              </a>
            </div>
          </motion.div>
        </motion.div>

        {/* Bottom Section - Copyright */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-12 pt-8 border-t border-white/10"
        >
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-gray-500">
            {/* Copyright text */}
            <p className="text-center sm:text-left">
              © {currentYear} Rupesh Dwivedi. All rights reserved.
            </p>

            {/* Powered by text */}
            <p className="flex items-center gap-2 text-center sm:text-right">
              <span>Powered by</span>
              <span className="font-medium text-gray-400">Rupesh Dwivedi</span>
              
            </p>
          </div>
        </motion.div>
      </div>

      {/* Decorative bottom line */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-emerald-500/50 to-transparent" />
    </footer>
  );
};

export default Footer;