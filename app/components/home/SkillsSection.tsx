'use client';

import React from 'react';
import { motion, Variants } from 'framer-motion';
import { Code, Layers, Zap, Palette, Database, Settings, LucideIcon } from 'lucide-react';

interface Skill {
  id: string;
  name: string;
  icon: LucideIcon;
  color: string;
}

interface SkillCategory {
  id: string;
  title: string;
  skills: Skill[];
}

const SkillsSection: React.FC = () => {
  const skillCategories: SkillCategory[] = [
    {
      id: 'frontend',
      title: 'Frontend',
      skills: [
        { id: 'html', name: 'HTML', icon: Code, color: 'from-orange-500 to-red-500' },
        { id: 'css', name: 'CSS', icon: Palette, color: 'from-blue-500 to-cyan-500' },
        { id: 'javascript', name: 'JavaScript', icon: Zap, color: 'from-yellow-500 to-amber-500' },
        { id: 'typescript', name: 'TypeScript', icon: Code, color: 'from-blue-600 to-blue-400' },
      ],
    },
    {
      id: 'frameworks',
      title: 'Frameworks & Libraries',
      skills: [
        { id: 'react', name: 'React', icon: Layers, color: 'from-cyan-500 to-blue-500' },
        { id: 'nextjs', name: 'Next.js', icon: Settings, color: 'from-gray-700 to-gray-500' },
        { id: 'tailwind', name: 'Tailwind CSS', icon: Palette, color: 'from-teal-500 to-cyan-500' },
        { id: 'framer', name: 'Framer Motion', icon: Zap, color: 'from-purple-500 to-pink-500' },
      ],
    },
  ];

  // Flatten all skills for the main grid display
  const allSkills: Skill[] = skillCategories.flatMap(category => category.skills);

  // Animation variants with proper TypeScript typing
  const containerVariants: Variants = {
    hidden: {
      opacity: 0,
    },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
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
        duration: 0.7,
        ease: [0.25, 0.46, 0.45, 0.94],
      },
    },
  };

  const subheadingVariants: Variants = {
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
        delay: 0.2,
      },
    },
  };

  const skillVariants: Variants = {
    hidden: {
      opacity: 0,
      scale: 0.8,
      y: 20,
    },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: [0.25, 0.46, 0.45, 0.94],
      },
    },
  };

  return (
    <section
      id="skills"
      className="relative py-20 sm:py-24 lg:py-32 bg-black overflow-hidden"
    >
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        
        {/* Subtle grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.015]"
          style={{
            backgroundImage: `
              linear-gradient(to right, white 1px, transparent 1px),
              linear-gradient(to bottom, white 1px, transparent 1px)
            `,
            backgroundSize: '4rem 4rem',
          }}
        />
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Section Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={containerVariants}
          className="text-center max-w-3xl mx-auto mb-16 lg:mb-20 space-y-6"
        >
          {/* Section Label */}
          <motion.div
            variants={headingVariants}
            className="inline-flex items-center gap-2 mx-auto"
          >
            <div className="h-px w-8 bg-linear-to-br from-transparent via-emerald-500 to-transparent" />
            <span className="text-sm font-semibold text-emerald-400 uppercase tracking-wider">
              Expertise
            </span>
            <div className="h-px w-8 bg-linear-to-br from-transparent via-emerald-500 to-transparent" />
          </motion.div>

          {/* Main Heading */}
          <motion.h2
            variants={headingVariants}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight"
          >
            Skills &{' '}
            <span className="relative inline-block">
              <span className="relative z-10 bg-linear-to-br from-emerald-400 via-teal-400 to-cyan-500 bg-clip-text text-transparent">
                Technologies
              </span>
              
            </span>
          </motion.h2>

          {/* Subheading */}
          <motion.p
            variants={subheadingVariants}
            className="text-lg sm:text-xl text-gray-400 leading-relaxed"
          >
            Technologies I use to build high-quality web applications
          </motion.p>
        </motion.div>

        {/* Skills Grid */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={containerVariants}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 sm:gap-6 max-w-5xl mx-auto"
        >
          {allSkills.map((skill) => {
            const IconComponent = skill.icon;

            return (
              <motion.div
                key={skill.id}
                variants={skillVariants}
                whileHover={{
                  scale: 1.08,
                  transition: { duration: 0.2, ease: 'easeOut' },
                }}
                whileTap={{ scale: 0.95 }}
                className="group relative"
              >
                {/* Skill Card */}
                <div className="relative h-full p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 transition-all duration-300 group-hover:bg-white/8 group-hover:border-white/20 group-hover:shadow-[0_0_30px_rgba(16,185,129,0.15)]">
                  {/* Icon */}
                  <div className="flex flex-col items-center gap-4 text-center">
                    <div className={`relative inline-flex items-center justify-center w-14 h-14 rounded-xl bg-linear-to-br ${skill.color} p-0.5`}>
                      <div className="w-full h-full rounded-[10px] bg-black flex items-center justify-center">
                        <IconComponent className="w-7 h-7 text-white" />
                      </div>
                    </div>

                    {/* Skill Name */}
                    <h3 className="text-base font-semibold text-white group-hover:text-emerald-400 transition-colors duration-300">
                      {skill.name}
                    </h3>
                  </div>

                  {/* Hover glow effect */}
                  <div className="absolute inset-0 rounded-2xl bg-linear-to-br from-emerald-500/0 via-teal-500/0 to-cyan-500/0 opacity-0 group-hover:opacity-5 transition-opacity duration-300 pointer-events-none" />
                </div>

                {/* External glow on hover */}
                <div className={`absolute -inset-0.5 rounded-2xl bg-linear-to-br ${skill.color} opacity-0 blur group-hover:opacity-20 transition-opacity duration-300 -z-10`} />
              </motion.div>
            );
          })}
        </motion.div>

        {/* Alternative Category-Based Display (Optional - Commented Out) */}
    

        {/* Optional Bottom Text */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{
            duration: 0.8,
            delay: 0.5,
            ease: [0.25, 0.46, 0.45, 0.94],
          }}
          className="mt-16 lg:mt-20 text-center max-w-2xl mx-auto"
        >
          <p className="text-gray-400 text-base sm:text-lg leading-relaxed">
            I'm always learning and exploring new technologies to stay up-to-date
            with the latest web development trends and best practices.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default SkillsSection;