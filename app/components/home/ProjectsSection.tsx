"use client";

import { motion, Variants } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import Image, { StaticImageData } from "next/image";
import Link from "next/link";
import HE from "../../../public/HE.png"
import SD from "../../../public/SD.png"
import WE from "../../../public/WE.png"
interface Project {
  id: string;
  title: string;
  description: string;
  
  techStack: string[];
  liveUrl: string;
  sourceUrl: string;
   image: StaticImageData;
}

const projects: Project[] = [
  {
    id: "1",
    title: "Agricultural Products Platform",
description:
  "A modern agriculture-focused platform showcasing seedling trays, pots, and cocopeat manufacturing with product catalog, inquiry system, and optimized performance.",

    image: HE,
    techStack: ["React.js", "javascript", "Tailwind", "Framer-Motion","Lucide-React"],
    liveUrl: "https://harsh-enterprises-jc2z.vercel.app/",
    sourceUrl: "https://github.com/rkdwivedi933/Harsh_Enterprises",
  },
  {
  id: "2",
  title: "Star Dance Academy Website",
  description:
    "A modern and responsive website for Star Dance Academy featuring class details, instructor profiles, event highlights, and smooth animations for an engaging user experience.",
  image: SD,
  techStack: [
    "React.js",
    "JavaScript",
    "Tailwind CSS",
    "Framer Motion",
    "Lucide React"
  ],
  liveUrl: "https://star-dance-academy-q223.vercel.app/",
  sourceUrl: "https://github.com/rkdwivedi933/Star-Dance-Academy",
},

  {
  id: "3",
  title: "Kainch Event Planner",
  description:
    "A modern and elegant wedding event planner website featuring service details, gallery, booking inquiries, and smooth animations for a premium user experience.",
  image: WE,
  techStack: [
    "Next.js",
    "Typescript",
    "Tailwind CSS",
    "Framer Motion",
    "Lucide React"
  ],
  liveUrl: "https://kainch-event-planner.vercel.app/",
  sourceUrl: "https://github.com/rkdwivedi933/Kainch-Event-Planner",
},

];

const container: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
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
export default function ProjectPage() {
  return (
    <section
    id="projects"
     className="relative min-h-full bg-linear-to-b from-black via-zinc-950 to-black py-20 overflow-hidden">


      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={container}
          className="text-center max-w-3xl mx-auto mb-20"
        >
           {/* Section Label */}
                    <motion.div
                      variants={headingVariants}
                      className="inline-flex items-center gap-2 mx-auto mb-10"
                    >
                      <div className="h-px w-8 bg-linear-to-r from-transparent via-emerald-500 to-transparent" />
                      <span className="text-sm font-semibold text-emerald-400 uppercase tracking-wider">
                        Projects
                      </span>
                      <div className="h-px w-8 bg-linear-to-r from-transparent via-emerald-500 to-transparent" />
                    </motion.div>
          <motion.h1
            variants={item}
            className="text-5xl md:text-6xl font-bold text-white"
          >
            My{" "}
            <span className="bg-linear-to-r from-emerald-400 via-teal-400 to-cyan-500 bg-clip-text text-transparent">
              Projects
            </span>
          </motion.h1>

          <motion.p variants={item} className="mt-6 text-lg text-gray-400">
            A collection of projects showcasing my skills, creativity, and
            experience.
          </motion.p>
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={container}
          className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3"
        >
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              variants={item}
              whileHover={{ y: -12 }}
              className="group relative rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 overflow-hidden hover:border-emerald-500/50 transition-all"
            >
              {/* Image */}
              <div className="relative h-56 overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition" />
              </div>

              {/* Content */}
              <div className="p-6 space-y-4">
                <h3 className="text-xl font-semibold text-white group-hover:text-emerald-400 transition">
                  {project.title}
                </h3>

                <p className="text-sm text-gray-400 line-clamp-2">
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Buttons */}
                <div className="flex gap-3 pt-4">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2 bg-linear-to-r from-emerald-500 to-teal-500 text-white text-sm font-semibold rounded-lg hover:scale-105 transition"
                  >
                    Live
                    <ExternalLink size={16} />
                  </a>

                  <a
                    href={project.sourceUrl}
                    target="_blank"
                    className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white hover:bg-white/10 transition"
                  >
                    <Github size={16} />
                    Code
                  </a>
                </div>
              </div>

              {/* Index Badge */}
              <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/60 border border-white/10 text-emerald-400 flex items-center justify-center text-sm font-bold">
                {index + 1}
              </div>
            </motion.div>
          ))}
        </motion.div>
        {/* Optional CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{
            duration: 0.8,
            delay: 0.6,
            ease: [0.25, 0.46, 0.45, 0.94],
          }}
          className="mt-16 lg:mt-20 text-center"
        >
          <p className="text-gray-400 text-lg mb-6">
            Want to see more?{" "}
            <span className="text-white font-medium">
              Check out my full portfolio
            </span>
          </p>
          <Link href="/project-page">
          
          <button
            
            className="inline-flex items-center gap-2 px-8 py-4 bg-white/5 backdrop-blur-md border border-white/10 text-white font-semibold rounded-xl hover:bg-white/10 hover:border-emerald-500/50 hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer"
          >
            View All Projects
            <ExternalLink className="w-5 h-5" />
          </button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
