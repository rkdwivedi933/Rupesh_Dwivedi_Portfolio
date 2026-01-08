"use client";

import { motion, Variants } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { JSX, useEffect, useState } from "react";

type Star = {
  id: number;
  x: number;
  y: number;
  size: number;
  duration: number;
  delay: number;
  moveX: number;
  moveY: number;
};

const HeroSection = (): JSX.Element => {
  const [stars, setStars] = useState<Star[]>([]);

  // ✅ Generate stars ONLY on client (fix hydration mismatch)
  useEffect(() => {
    const generatedStars: Star[] = Array.from({ length: 200 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 1 + 1.5,
      duration: Math.random() * 1 + 0.8,
      delay: Math.random() * 0.5,
      moveX: (Math.random() - 0.5) * 40,
      moveY: (Math.random() - 0.5) * 40,
    }));

    setStars(generatedStars);
  }, []);

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.3 },
    },
  };

  const fadeUpVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
    },
  };

  const badgeVariants: Variants = {
    hidden: { opacity: 0, y: -15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  const handleScrollToContact = (): void => {
    document.getElementById("contact")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const handleScrollToProjects = (): void => {
    document.getElementById("projects")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <section className="relative h-screen w-full bg-black overflow-hidden flex items-center justify-center animate-blurFade">
      {/* FLOATING STARS */}
      <div className="absolute inset-0">
        {stars.map((star) => (
          <motion.div
            key={star.id}
            className="absolute rounded-full bg-white"
            style={{
              left: `${star.x}%`,
              top: `${star.y}%`,
              width: `${star.size}px`,
              height: `${star.size}px`,
            }}
            animate={{
              x: [0, star.moveX, 0],
              y: [0, star.moveY, 0],
              opacity: [0.3, 0.8, 0.3],
            }}
            transition={{
              duration: star.duration,
              repeat: Infinity,
              delay: star.delay,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {/* ORB */}
      <div className="absolute inset-0 flex items-center justify-center z-0">
        <motion.div
          className="w-96 h-96"
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 6, ease: "linear" }}
        >
          <svg viewBox="0 0 100 100" className="w-full h-full" fill="none">
            <circle
              cx="50"
              cy="50"
              r="45"
              stroke="url(#g1)"
              strokeWidth="3.5"
              strokeDasharray="10 5"
              opacity="0.7"
            />
            <circle
              cx="50"
              cy="50"
              r="35"
              stroke="url(#g2)"
              strokeWidth="2.5"
              strokeDasharray="6 4"
              opacity="0.9"
            />
            <circle cx="50" cy="50" r="25" fill="url(#fill)" opacity="0.95" />
            <circle cx="50" cy="50" r="6" fill="url(#glow)" />

            <defs>
              <linearGradient id="g1">
                <stop offset="0%" stopColor="#059669" />
                <stop offset="50%" stopColor="#34d399" />
                <stop offset="100%" stopColor="#059669" />
              </linearGradient>

              <linearGradient id="g2">
                <stop offset="0%" stopColor="#10b981" />
                <stop offset="100%" stopColor="#2dd4bf" />
              </linearGradient>

              <radialGradient id="fill">
                <stop offset="0%" stopColor="#6ee7b7" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#059669" stopOpacity="0.4" />
              </radialGradient>

              <radialGradient id="glow">
                <stop offset="0%" stopColor="#ecfdf5" />
                <stop offset="100%" stopColor="#34d399" stopOpacity="0.6" />
              </radialGradient>
            </defs>
          </svg>
        </motion.div>
      </div>

      {/* CONTENT */}
      <motion.div
        className="relative z-10 max-w-5xl mx-auto px-6 text-center"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div variants={badgeVariants} className="mb-8">
          <div className="inline-flex items-center gap-2 bg-zinc-900/80 backdrop-blur-md rounded-full border border-zinc-800/50 shadow-xl px-3 py-1">
            <span className="bg-emerald-400 text-xs font-bold px-3 py-1 rounded-full text-white">
              New
            </span>
            <span className="text-sm text-white">Freelance Web Developer</span>
          </div>
        </motion.div>

        <motion.h1
          variants={fadeUpVariants}
          className="text-4xl md:text-6xl font-bold text-white mb-6"
        >
          Hi, I'm Rupesh Dwivedi
        </motion.h1>

        <motion.p
          variants={fadeUpVariants}
          className="text-zinc-400 max-w-2xl mx-auto mb-10"
        >
          I build fast, modern & scalable websites using React & Next.js
        </motion.p>

        <motion.div
          variants={fadeUpVariants}
          className="flex flex-col sm:flex-row justify-center gap-4"
        >
          <button
            onClick={handleScrollToContact}
            className="group inline-flex items-center justify-center gap-2 px-8 py-4 bg-linear-to-r from-emerald-500 to-teal-500 text-white font-semibold rounded-xl hover:scale-105 transition"
          >
            Hire Me
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition" />
          </button>


          <button
            onClick={handleScrollToProjects}
            className="px-6 py-3 border border-gray-500 text-white rounded-xl hover:bg-white/10 transition"
          >
            View Projects
          </button>

        </motion.div>
      </motion.div>

      <style jsx>{`
        @keyframes blurFade {
          from {
            filter: blur(30px);
            opacity: 0;
          }
          to {
            filter: blur(0);
            opacity: 1;
          }
        }
        .animate-blurFade {
          animation: blurFade 0.7s ease-out forwards;
        }
      `}</style>
    </section>
  );
};

export default HeroSection;
