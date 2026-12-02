"use client";
import { motion, useReducedMotion } from "framer-motion";
import { FaArrowUpRightFromSquare, FaGithub } from "react-icons/fa6";
import { projects } from "@/data/projects";
import Title from "./Title";

export default function Projects() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="projects" className="mx-auto max-w-5xl px-6 py-20">
      <Title first="My" accent="Projects" sub="A few things I have built." />

      <div className="mt-10 grid gap-5 md:grid-cols-2">
        {projects.map((p, i) => (
          <motion.article
            key={p.title}
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: Math.min(i * 0.08, 0.32) }}
            whileHover={reduceMotion ? undefined : { y: -6 }}
            whileTap={reduceMotion ? undefined : { scale: 0.99 }}
            className="glass glass-interactive group relative flex flex-col overflow-hidden p-6 sm:p-7"
          >
            <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-orange via-pink to-violet opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            <div className="mb-5 h-px w-12 bg-linear-to-r from-orange/70 to-pink/70" />

            <h3 className="text-xl font-bold transition-colors duration-300 group-hover:text-orange sm:text-2xl">
              {p.title}
            </h3>
            <p className="mt-3 flex-1 text-sm font-medium leading-7 text-muted/90 sm:text-base">
              {p.desc}
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {p.tech.map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-white/10 bg-white/[0.06] px-3 py-1.5 text-xs font-medium text-white/80 transition-colors duration-200 group-hover:border-white/15"
                >
                  {t}
                </span>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap gap-x-5 gap-y-3 border-t border-white/10 pt-5 text-sm font-semibold">
              {p.live && (
                <a
                  href={p.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-orange transition-colors hover:text-orange/100 hover:scale-110"
                >
                  <FaArrowUpRightFromSquare size={13} />
                  Live demo
                </a>
              )}
              {p.repo && (
                <a
                  href={p.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-white/75 transition-colors hover:text-white hover:scale-110"
                >
                  <FaGithub size={15} />
                  Source code
                </a>
              )}
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}