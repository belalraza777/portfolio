"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import { FaArrowRight, FaCode, FaDownload } from "react-icons/fa6";
import Image from "next/image";
import { profile } from "@/data/profile";
import Socials from "./Socials";
import Resume from "./Resume";

// Reveal the intro items one after another.
const reveal: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: "easeOut" },
  },
};

const stagger: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.08 } },
};

export default function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative isolate mx-auto flex min-h-[calc(100svh-5rem)] max-w-6xl items-center overflow-hidden px-6 py-20">
      <div className="pointer-events-none absolute -left-40 top-20 -z-10 h-80 w-80 rounded-full bg-pink/10 blur-[120px]" />
      <div className="pointer-events-none absolute -right-20 bottom-10 -z-10 h-80 w-80 rounded-full bg-orange/10 blur-[120px]" />

      <div className="grid w-full items-center gap-14 md:grid-cols-[1.1fr_0.9fr] md:gap-10">
        {/* Intro: show availability, name, and role. Reduced-motion users skip the entrance. */}
        <motion.div
          initial={reduceMotion ? false : "hidden"}
          animate="visible"
          variants={stagger}
          className="relative z-10"
        >
          {/* Availability */}
          <motion.div
            variants={reveal}
            className="glass inline-flex items-center gap-3 px-4 py-2 text-sm text-muted"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute h-full w-full animate-ping rounded-full bg-green-400 opacity-60" />
              <span className="relative h-2.5 w-2.5 rounded-full bg-green-400" />
            </span>
            {profile.status}
          </motion.div>

          {/* Name and role */}
          <motion.h1
            variants={reveal}
            className="mt-7 text-5xl font-extrabold leading-[1.08] tracking-tight sm:text-6xl md:text-7xl"
          >
            Hi, I&apos;m{" "}
            <span className="shine inline-block bg-linear-to-r from-orange via-pink to-orange bg-clip-text text-transparent">
              {profile.name}
            </span>
          </motion.h1>

          <motion.div variants={reveal} className="mt-6">
            <p className="text-xl font-bold tracking-tight text-white/95 sm:text-2xl md:text-3xl">
              {profile.role}
            </p>
            <p className="mt-4 max-w-xl text-sm leading-7 text-muted sm:text-base">
              I build thoughtful web experiences, from reliable backend systems
              to polished, user-friendly interfaces.
            </p>
          </motion.div>

          {/* Main actions */}
          <motion.div variants={reveal} className="mt-8 flex flex-wrap gap-4">
            <a href="#projects" className="btn-main group">
              Explore My Work
              <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            <Resume className="btn-glass">
              <FaDownload />
              Download Resume
            </Resume>
          </motion.div>

          {/* Social links */}
          <motion.div
            variants={reveal}
            className="mt-9 border-t border-white/15 pt-6"
          >
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-muted/80">
              Let&apos;s Connect
            </p>
            <Socials />
          </motion.div>
        </motion.div>

        {/* Profile card: a photo and a short introduction. */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 18, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.7, delay: reduceMotion ? 0 : 0.25, ease: "easeOut" }}
          className="relative mx-auto w-full max-w-sm md:max-w-md"
          aria-label="Profile photo of Belal Raza"
        >
          <div className="pointer-events-none absolute inset-8 rounded-full bg-violet/20 blur-[80px]" />
          {/* A gentle float adds depth and stops when reduced motion is enabled. */}
          <motion.div
            animate={reduceMotion ? undefined : { y: [0, -8, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            whileHover={reduceMotion ? undefined : { y: -4 }}
            className="glass relative overflow-hidden p-6 shadow-2xl shadow-violet/20 sm:p-8"
          >
            <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-orange via-pink to-violet" />
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div className="flex items-center gap-2" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-pink/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-orange/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-green-400/80" />
              </div>
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/45">
                Developer profile
              </span>
            </div>

            {/* Circular photo framed by the card's decorative rings. */}
            <div className="relative mx-auto my-8 h-64 w-64 overflow-hidden rounded-full shadow-[0_0_60px_rgba(224,112,138,0.2)] sm:h-72 sm:w-72">
              <Image
                src="/profile.png"
                alt="Portrait of Belal Raza"
                fill
                sizes="(min-width: 640px) 288px, 256px"
                className="rounded-full object-cover"
              />
              <div className="pointer-events-none absolute inset-0 z-10 rounded-full border border-dashed border-white/20" />
              <div className="pointer-events-none absolute inset-4 z-10 rounded-full border border-orange/25" />
              <span className="absolute right-2 top-8 z-20 grid h-10 w-10 place-items-center rounded-xl border border-white/15 bg-white/10 text-orange shadow-lg backdrop-blur-md sm:right-0">
                <FaCode />
              </span>
            </div>

            <div className="text-center">
              <p className="text-lg font-bold">{profile.name}</p>
              <p className="mt-1 text-sm text-muted/75">{profile.role}</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
