'use client';

import React from 'react';
import Image, { StaticImageData } from 'next/image';
import { motion, Variants } from 'framer-motion';
import { ExternalLink, Github, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

import HE from '../../public/HE.png';
import SD from '../../public/SD.png';
import WE from '../../public/WE.png';
import NV from '../../public/NV.png';
import gym from '../../public/gym.png';
import car from '../../public/car.png';
interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  image: StaticImageData;
  techStack: string[];
  liveUrl: string;
  sourceUrl: string;
  featured?: boolean;
}

export default function ProjectsPage(): React.JSX.Element {
  const projects: Project[] = [
    {
      id: '1',
      title: 'Agricultural Products Platform',
      description:
        'A modern agriculture-focused platform showcasing seedling trays, pots, and cocopeat manufacturing with product catalog and inquiry system.',
      longDescription: '',
      image: HE,
      techStack: [
        'React.js',
        'JavaScript',
        'Tailwind CSS',
        'Framer Motion',
        'Lucide React',
      ],
      liveUrl: 'https://harsh-enterprises-jc2z.vercel.app/',
      sourceUrl: 'https://github.com/rkdwivedi933/Harsh_Enterprises',
      featured: true,
    },
    {
      id: '2',
      title: 'Star Dance Academy Website',
      description:
        'A modern and responsive website for a dance academy featuring classes, instructors, events, and smooth animations.',
      longDescription: '',
      image: SD,
      techStack: [
        'React.js',
        'JavaScript',
        'Tailwind CSS',
        'Framer Motion',
        'Lucide React',
      ],
      liveUrl: 'https://star-dance-academy-q223.vercel.app/',
      sourceUrl: 'https://github.com/rkdwivedi933/Star-Dance-Academy',
    },
    {
      id: '3',
      title: 'Kainch Event Planner',
      description:
        'An elegant wedding event planner website with gallery, booking inquiries, and premium animations.',
      longDescription: '',
      image: WE,
      techStack: [
        'Next.js',
        'TypeScript',
        'Tailwind CSS',
        'Framer Motion',
        'Lucide React',
      ],
      liveUrl: 'https://kainch-event-planner.vercel.app/',
      sourceUrl: 'https://github.com/rkdwivedi933/Kainch-Event-Planner',
    },
    {
  id: '4',
  title: 'Nagar Van Event Park',
  description:
    'A nature-inspired event park website for Nagar Van featuring event highlights, gallery, booking inquiries, and smooth animations.',
  longDescription:
    'Nagar Van is a green event park designed for cultural programs, public events, celebrations, and community gatherings. The website showcases upcoming events, venue details, image galleries, and an easy inquiry system with a calm, nature-focused design.',
  image: NV,
  techStack: [
    'React.js',
    'JavaScript',
    'Tailwind CSS',
    'Framer Motion',
    'Lucide React',
  ],
  liveUrl: 'https://nagarvan-web-app-he31.vercel.app/',
  sourceUrl: 'https://github.com/rkdwivedi933/Nagarvan-Web-App',
},
 {
  id: '5',
  title: 'Gym & Fitness Website',
  description:
    'A modern gym and fitness website featuring training programs, membership plans, trainer profiles, and smooth animations.',
  longDescription:
    'This gym and fitness website is designed to showcase workout programs, membership options, trainer details, and facilities. It includes a responsive layout, engaging animations, and an easy inquiry system to help users join the fitness journey.',
  image: gym,
  techStack: [
    'React.js',
    'JavaScript',
    'Tailwind CSS',
    'Framer Motion',
    'Lucide React',
  ],
  liveUrl: 'https://gym-sepia-five.vercel.app/',
  sourceUrl: 'https://github.com/rkdwivedi933/sunsportsarena',
},
{
  id: '6',
  title: 'Car Demo & Showcase Website',
  description:
    'A modern car demo website showcasing vehicle models, features, specifications, and smooth animations.',
  longDescription:
    'This car demo and showcase website is designed to highlight car models, detailed specifications, feature highlights, and visual galleries. It includes a responsive layout, interactive sections, and smooth animations for an engaging user experience.',
  image: car,
  techStack: [
    'React.js',
    'JavaScript',
    'Tailwind CSS',
    'Framer Motion',
    'Lucide React',
  ],
  liveUrl: 'https://car-ui-rho.vercel.app/',
  sourceUrl: 'https://github.com/rkdwivedi933/Car-UI',
},



  ];

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.2 },
    },
  };

  const headingVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: 'easeOut' },
    },
  };

  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  };

  return (
    <main className="min-h-screen bg-black text-white">
      {/* Background glow */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 py-24">
        {/* Back */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-gray-400 hover:text-emerald-400 mb-14"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Home
        </Link>

        {/* Header */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <motion.span
            variants={headingVariants}
            className="text-sm uppercase tracking-widest text-emerald-400"
          >
            Portfolio
          </motion.span>

          <motion.h1
            variants={headingVariants}
            className="text-5xl font-bold mt-4"
          >
            My{' '}
            <span className="bg-linear-to-r from-emerald-400 to-cyan-500 bg-clip-text text-transparent">
              Projects
            </span>
          </motion.h1>

          <motion.p
            variants={headingVariants}
            className="text-gray-400 mt-6"
          >
            A selection of my recent work with modern UI and smooth animations
          </motion.p>
        </motion.div>

        {/* Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid gap-10 md:grid-cols-2 lg:grid-cols-3"
        >
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              variants={cardVariants}
              whileHover={{ y: -12 }}
              className="relative group"
            >
              <div className="rounded-2xl overflow-hidden bg-white/5 border border-white/10 backdrop-blur-sm hover:border-emerald-500/50 transition">
                {/* Image */}
                <div className="relative h-60 overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-110 transition duration-500"
                    priority={index === 0}
                  />
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition" />
                </div>

                {/* Content */}
                <div className="p-6 space-y-4">
                  <h3 className="text-xl font-bold group-hover:text-emerald-400 transition">
                    {project.title}
                  </h3>

                  <p className="text-sm text-gray-400">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 text-xs rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-3 pt-2">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2 bg-linear-to-r from-emerald-500 to-teal-500 rounded-lg font-semibold hover:scale-105 transition"
                    >
                      Live
                      <ExternalLink className="w-4 h-4" />
                    </a>

                    <a
                      href={project.sourceUrl}
                      target="_blank"
                      className="inline-flex items-center gap-2 px-4 py-2 border border-white/15 rounded-lg hover:bg-white/10 transition"
                    >
                      <Github className="w-4 h-4" />
                      Code
                    </a>
                  </div>
                </div>

                {/* Index */}
                <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/60 border border-white/10 flex items-center justify-center text-sm text-emerald-400">
                  {index + 1}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA */}
        <div className="mt-24 text-center">
          <h3 className="text-3xl font-bold">Like what you see?</h3>
          <p className="text-gray-400 mt-3">
            Let’s build something amazing together
          </p>
          <Link
            href="/#contact"
            className="inline-block mt-6 px-8 py-4 bg-linear-to-r from-emerald-500 to-teal-500 rounded-xl font-semibold hover:scale-105 transition"
          >
            Get In Touch
          </Link>
        </div>
      </div>
    </main>
  );
}
