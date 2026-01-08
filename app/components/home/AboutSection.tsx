'use client';

import React from 'react';
import { motion, Variants } from 'framer-motion';
import { User, Code, Layout, Search, LucideIcon } from 'lucide-react';
import { AnimatedNumber } from '../layout/AnimatedNumber';

interface Highlight {
  id: string;
  icon: LucideIcon;
  title: string;
  description: string;
}
interface AnimatedNumberProps {
  value: number;
  duration?: number;
  suffix?: string;
}


const AboutSection: React.FC = () => {
  const highlights: Highlight[] = [
    {
      id: 'experience',
      icon: User,
      title: '1+ Years Experience',
      description: 'Building modern web applications',
    },
    {
      id: 'tech-stack',
      icon: Code,
      title: 'Modern Tech Stack',
      description: 'React, Next.js, TypeScript & more',
    },
    {
      id: 'responsive',
      icon: Layout,
      title: 'Responsive Design',
      description: 'Pixel-perfect on all devices',
    },
    {
      id: 'seo',
      icon: Search,
      title: 'SEO Friendly Code',
      description: 'Optimized for search engines',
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
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const headingVariants: Variants = {
    hidden: {
      opacity: 0,
      y: 30,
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

  const textVariants: Variants = {
    hidden: {
      opacity: 0,
      y: 30,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.25, 0.46, 0.45, 0.94],
        delay: 0.2,
      },
    },
  };

  const cardVariants: Variants = {
    hidden: {
      opacity: 0,
      y: 40,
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
    <section
      id="about"
      className="relative py-20 sm:py-24 lg:py-32 bg-linear-to-b from-black via-zinc-950 to-black overflow-hidden"
    >
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Subtle gradient orb */}
        <div className="absolute top-1/3 left-0 w-96 h-96 bg-linear-to-br from-emerald-500/10 via-teal-500/5 to-transparent rounded-full blur-3xl transform -translate-x-1/2" />
        <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-linear-to-tl from-cyan-500/10 via-blue-500/5 to-transparent rounded-full blur-3xl transform translate-x-1/2" />
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Left Column - Text Content */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={containerVariants}
            className="space-y-6"
          >
            {/* Section Heading */}
            <motion.div variants={headingVariants} className="space-y-4">
              <div className="inline-flex items-center gap-2">
                <div className="h-px w-12 bg-linear-to-r from-emerald-500 to-teal-500" />
                <span className="text-sm font-semibold text-emerald-400 uppercase tracking-wider">
                  About Me
                </span>
              </div>
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight">
                Building Digital{' '}
                <span className="relative inline-block">
                  <span className="relative z-10 bg-linear-to-r from-emerald-400 via-teal-400 to-cyan-500 bg-clip-text text-transparent">
                    Experiences
                  </span>
                 
                </span>
              </h2>
            </motion.div>

            {/* Description Text */}
            <motion.p
              variants={textVariants}
              className="text-lg sm:text-xl text-gray-400 leading-relaxed max-w-2xl"
            >
              I'm a freelance frontend developer focused on building{' '}
              <span className="text-white font-medium">modern</span>,{' '}
              <span className="text-white font-medium">fast</span> and{' '}
              <span className="text-white font-medium">user-friendly</span>{' '}
              websites. I help businesses and individuals turn ideas into
              high-quality digital products.
            </motion.p>

            {/* Additional Info (Optional) */}
            <motion.div
              variants={textVariants}
              className="pt-4 space-y-4 border-t border-white/10"
            >
              <p className="text-base text-gray-500 leading-relaxed">
                With a passion for clean code and pixel-perfect design, I
                specialize in creating performant web applications that deliver
                exceptional user experiences across all devices.
              </p>
            </motion.div>
          </motion.div>

          {/* Right Column - Highlight Cards */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={containerVariants}
            className="grid sm:grid-cols-2 gap-4 lg:gap-5"
          >
            {highlights.map((highlight) => {
              const IconComponent = highlight.icon;
              
              return (
                <motion.div
                  key={highlight.id}
                  variants={cardVariants}
                  whileHover={{
                    y: -8,
                    transition: { duration: 0.3, ease: 'easeOut' },
                  }}
                  className="group relative"
                >
                  {/* Card */}
                  <div className="relative h-full p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 transition-all duration-300 group-hover:bg-white/[0.07] group-hover:border-emerald-500/30 ">
                    {/* Icon Container */}
                    <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-linear-to-br from-emerald-500/20 to-teal-500/20 border border-emerald-500/20 mb-4 group-hover:scale-110 transition-transform duration-300">
                      <IconComponent className="w-6 h-6 text-emerald-400" />
                    </div>

                    {/* Card Content */}
                    <h3 className="text-lg font-bold text-white mb-2 group-hover:text-emerald-400 transition-colors duration-300">
                      {highlight.title}
                    </h3>
                    <p className="text-sm text-gray-500 leading-relaxed">
                      {highlight.description}
                    </p>

                    {/* Hover Glow Effect */}
                   
                  </div>

                </motion.div>
              );
            })}
          </motion.div>
        </div>

        {/* Bottom CTA or Stats (Optional) */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="mt-16 pt-16 border-t border-white/10"
        >
          
<div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
  <div className="space-y-2">
    <div className="text-3xl sm:text-4xl font-bold text-white">
      <AnimatedNumber value={50} suffix="+" />
    </div>
    <div className="text-sm text-gray-500 font-medium uppercase tracking-wider">
      Projects
    </div>
  </div>

  <div className="space-y-2">
    <div className="text-3xl sm:text-4xl font-bold text-white">
      <AnimatedNumber value={30} suffix="+" />
    </div>
    <div className="text-sm text-gray-500 font-medium uppercase tracking-wider">
      Clients
    </div>
  </div>

  <div className="space-y-2">
    <div className="text-3xl sm:text-4xl font-bold text-white">
      <AnimatedNumber value={100} suffix="%" />
    </div>
    <div className="text-sm text-gray-500 font-medium uppercase tracking-wider">
      Satisfaction
    </div>
  </div>

  <div className="space-y-2">
    <div className="text-3xl sm:text-4xl font-bold text-white">
      <AnimatedNumber value={24} suffix="/7" />
    </div>
    <div className="text-sm text-gray-500 font-medium uppercase tracking-wider">
      Support
    </div>
  </div>
</div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;