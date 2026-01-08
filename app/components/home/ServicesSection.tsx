"use client";

import React from "react";
import { motion, Variants } from "framer-motion";
import { Code, LayoutDashboard, Rocket, LucideIcon } from "lucide-react";

interface Service {
  id: string;
  icon: LucideIcon;
  title: string;
  description: string;
}

const ServicesSection: React.FC = () => {
  const services: Service[] = [
    {
      id: "web-development",
      icon: Code,
      title: "Web Development",
      description: "Modern, fast and scalable websites using React & Next.js",
    },
    {
      id: "ui-ux-design",
      icon: LayoutDashboard,
      title: "UI / UX Design",
      description: "Clean, user-friendly interfaces focused on conversions",
    },
    {
      id: "website-optimization",
      icon: Rocket,
      title: "Website Optimization",
      description: "Performance, SEO and responsiveness improvements",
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
        staggerChildren: 0.2,
        delayChildren: 0.1,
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

  const cardVariants: Variants = {
    hidden: {
      opacity: 0,
      y: 50,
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

  return (
    <section
      id="services"
      className="relative py-20 sm:py-20 lg:py-20 bg-black overflow-hidden"
    >
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Gradient orbs */}
        <div className="absolute top-1/4 right-0 w-125 h-125 bg-linear-to-bl from-emerald-500/10 via-teal-500/5 to-transparent rounded-full blur-3xl transform translate-x-1/3" />
        <div className="absolute bottom-1/4 left-0 w-125 h-125 bg-linear-to-tr from-cyan-500/10 via-blue-500/5 to-transparent rounded-full blur-3xl transform -translate-x-1/3" />

        {/* Subtle grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.015]"
          style={{
            backgroundImage: `
              linear-gradient(to right, white 1px, transparent 1px),
              linear-gradient(to bottom, white 1px, transparent 1px)
            `,
            backgroundSize: "5rem 5rem",
          }}
        />
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Section Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          className="text-center max-w-3xl mx-auto mb-16 lg:mb-20 space-y-6"
        >
          {/* Section Label */}
          <motion.div
            variants={headingVariants}
            className="inline-flex items-center gap-2 mx-auto"
          >
            <div className="h-px w-8 bg-linear-to-r from-transparent via-emerald-500 to-transparent" />
            <span className="text-sm font-semibold text-emerald-400 uppercase tracking-wider">
              Services
            </span>
            <div className="h-px w-8 bg-linear-to-r from-transparent via-emerald-500 to-transparent" />
          </motion.div>

          {/* Main Heading */}
          <motion.h2
            variants={headingVariants}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight"
          >
            My{" "}
            <span className="relative inline-block">
              <span className="relative z-10 bg-linear-to-r from-emerald-400 via-teal-400 to-cyan-500 bg-clip-text text-transparent">
                Services
              </span>
            </span>
          </motion.h2>

          {/* Subheading */}
          <motion.p
            variants={subheadingVariants}
            className="text-lg sm:text-xl text-gray-400 leading-relaxed"
          >
            I offer end-to-end web development services to help your business
            grow online.
          </motion.p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          {services.map((service, index) => {
            const IconComponent = service.icon;

            return (
              <motion.div
                key={service.id}
                variants={cardVariants}
                whileHover={{
                  y: -12,
                  transition: { duration: 0.3, ease: "easeOut" },
                }}
                className="group relative"
              >
                {/* Card Container */}
                <div
                  className="relative h-full p-8 rounded-2xl bg-linear-to-r
                 from-white/[0.07] to-white/2 backdrop-blur-sm border border-white/10 transition-all duration-300 group-hover:border-emerald-500/50 group-hover:bg-white/10 group-hover:shadow-[0_0_40px_rgba(16,185,129,0.15)]"
                >
                  {/* Icon Container */}
                  <div
                    className="relative inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-linear-to-r
                   from-emerald-500/20 to-teal-500/10 border border-emerald-500/20 mb-6 group-hover:scale-110 group-hover:border-emerald-400/40 transition-all duration-300"
                  >
                    <IconComponent className="w-8 h-8 text-emerald-400 group-hover:text-emerald-300 transition-colors duration-300" />

                    {/* Icon glow effect */}
                    <div
                      className="absolute inset-0 rounded-2xl "
                    />
                  </div>

                  {/* Card Content */}
                  <div className="space-y-4">
                    <h3 className="text-2xl font-bold text-white group-hover:text-emerald-400 transition-colors duration-300">
                      {service.title}
                    </h3>
                    <p className="text-base text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors duration-300">
                      {service.description}
                    </p>
                  </div>

                  {/* Decorative element */}
                  <div
                    className="absolute top-0 right-0 w-32 h-32 bg-linear-to-r
                   from-emerald-500/5 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  />
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Optional Bottom CTA */}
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
            Need a custom solution?{" "}
            <span className="text-white font-medium">
              Let's talk about your project.
            </span>
          </p>
          <button
            onClick={() => {
              const contactSection = document.getElementById("contact");
              if (contactSection) {
                contactSection.scrollIntoView({
                  behavior: "smooth",
                  block: "start",
                });
              }
            }}
            className="inline-flex items-center gap-2 px-8 py-4 bg-linear-to-r from-emerald-500 to-teal-500 text-white font-semibold rounded-xl  hover:scale-105 active:scale-95 transition-all duration-300"
          >
            Get In Touch
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesSection;
