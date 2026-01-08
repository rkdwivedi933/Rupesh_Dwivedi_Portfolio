"use client";

import React from "react";
import Link from "next/link";
import { motion, Variants } from "framer-motion";
import { Mail, MessageCircle, ArrowRight } from "lucide-react";

const ContactCTA: React.FC = () => {
  // WhatsApp link - replace with your actual phone number
  const whatsappNumber = "8871159319"; // Format: country code + number (no + or spaces)
  const whatsappMessage = encodeURIComponent(
    "Hi! I found your portfolio and would like to discuss a project."
  );
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

  // Animation variants with proper TypeScript typing
  const containerVariants: Variants = {
    hidden: {
      opacity: 0,
      scale: 0.95,
    },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.8,
        ease: [0.25, 0.46, 0.45, 0.94],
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
        duration: 0.7,
        ease: [0.25, 0.46, 0.45, 0.94],
      },
    },
  };
  const itemVariants: Variants = {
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

  const buttonVariants: Variants = {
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
    <section
      id="contact"
      className="relative py-20 sm:py-20 lg:py-20 bg-linear-to-b from-black via-zinc-950 to-black overflow-hidden"
    >
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Grid pattern overlay */}
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `
              linear-gradient(to right, white 1px, transparent 1px),
              linear-gradient(to bottom, white 1px, transparent 1px)
            `,
            backgroundSize: "4rem 4rem",
          }}
        />
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 sm:px-8 lg:px-12">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          className="text-center space-y-8 sm:space-y-10"
        >
          {/* Section Label */}
          <motion.div
            variants={headingVariants}
            className="inline-flex items-center gap-2 mx-auto mb-10"
          >
            <div className="h-px w-8 bg-linear-to-r from-transparent via-emerald-500 to-transparent" />
            <span className="text-sm font-semibold text-emerald-400 uppercase tracking-wider">
              Available for Work
            </span>
            <div className="h-px w-8 bg-linear-to-r from-transparent via-emerald-500 to-transparent" />
          </motion.div>

          {/* Main Heading */}
          <motion.div variants={itemVariants} className="space-y-4">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-tight tracking-tight">
              Let's Work{" "}
              <span className="relative inline-block">
                <span className="relative z-10 bg-linear-to-r from-emerald-400 via-teal-400 to-cyan-500 bg-clip-text text-transparent">
                  Together
                </span>
                {/* Animated glow */}
                <motion.span />
              </span>
            </h2>
          </motion.div>

          {/* Subheading */}
          <motion.p
            variants={itemVariants}
            className="text-lg sm:text-xl lg:text-2xl text-gray-400 leading-relaxed max-w-3xl mx-auto"
          >
            Have a project in mind or want to hire me?{" "}
            <span className="text-white font-medium">Let's talk.</span>
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={buttonVariants}
            className="flex flex-col sm:flex-row gap-4 sm:gap-5 justify-center items-center pt-4 sm:pt-8"
          >
            {/* Primary Button - Contact Me (Open Gmail) */}
            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=rupeshdwivedi93@gmail.com"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 sm:px-10 py-4 sm:py-5 bg-linear-to-r from-emerald-500 to-teal-500 text-white font-bold text-base sm:text-lg rounded-xl overflow-hidden transition-all duration-300  hover:scale-105 active:scale-95"
            >
              <Mail className="w-5 h-5 sm:w-6 sm:h-6 transition-transform duration-300 group-hover:scale-110" />
              <span className="relative z-10">Contact Me</span>
              <ArrowRight className="w-5 h-5 sm:w-6 sm:h-6 transition-transform duration-300 group-hover:translate-x-1" />
            </a>

            {/* Secondary Button - WhatsApp */}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 sm:px-10 py-4 sm:py-5 bg-white/5 backdrop-blur-md border-2 border-white/10 text-white font-bold text-base sm:text-lg rounded-xl hover:bg-white/10 hover:border-emerald-500/50 transition-all duration-300 hover:scale-105 active:scale-95 hover:shadow-[0_0_30px_rgba(16,185,129,0.2)]"
            >
              <MessageCircle className="w-5 h-5 sm:w-6 sm:h-6 transition-all duration-300 group-hover:scale-110 group-hover:rotate-12" />
              <span>WhatsApp Me</span>
              {/* Subtle glow on hover */}
              <div className="absolute inset-0 rounded-xl bg-linear-to-r from-emerald-500/0 to-teal-500/0 group-hover:from-emerald-500/10 group-hover:to-teal-500/10 transition-all duration-300" />
            </a>
          </motion.div>

          {/* Decorative Bottom Element */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.8 }}
            className="pt-8 flex justify-center"
          >
            <div className="relative">
              <div className="flex items-center gap-2">
                <div className="h-px w-16 bg-linear-to-r from-transparent via-emerald-500/50 to-transparent" />
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <div className="h-px w-16 bg-linear-to-r from-transparent via-emerald-500/50 to-transparent" />
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Floating particles effect (optional) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-1/4 left-1/4 w-2 h-2 rounded-full bg-emerald-400/40"
          animate={{
            y: [0, -100, 0],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute top-1/3 right-1/3 w-2 h-2 rounded-full bg-teal-400/40"
          animate={{
            y: [0, -120, 0],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1,
          }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-2 h-2 rounded-full bg-cyan-400/40"
          animate={{
            y: [0, -80, 0],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: 4.5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2,
          }}
        />
      </div>
    </section>
  );
};

export default ContactCTA;
