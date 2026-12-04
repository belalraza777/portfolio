
"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  FaArrowUpRightFromSquare,
  FaGithub,
} from "react-icons/fa6";

import { projects } from "@/data/projects";
import Title from "./Title";

export default function Projects() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="projects" className="mx-auto max-w-6xl px-6 py-24">
      <Title
        first="My"
        accent="Projects"
        sub="A collection of things I've designed, built and shipped."
      />

      <div className="mt-14 grid gap-6 md:grid-cols-2">
        {projects.map((project, index) => (
          <motion.article
            key={project.title}
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            whileInView={
              reduceMotion ? undefined : { opacity: 1, y: 0 }
            }
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: 0.5,
              delay: Math.min(index * 0.08, 0.32),
            }}
            whileHover={reduceMotion ? undefined : { y: -5 }}
            className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.055] p-6 shadow-[0_8px_32px_rgba(0,0,0,0.18)] backdrop-blur-xl transition-all duration-300 hover:border-white/20 hover:bg-white/[0.09] sm:p-7"
          >
            {/* Ambient glow */}
            <div className="pointer-events-none absolute -right-24 -top-24 h-48 w-48 rounded-full bg-violet/20 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100" />

            {/* Top accent */}
            <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-orange/50 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

            {/* Header */}
            <div className="relative mb-8 flex items-center justify-between">
              <span className="font-mono text-xs tracking-widest text-muted/50">
                PROJECT / {String(index + 1).padStart(2, "0")}
              </span>

              <span className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-muted/50">
                <span className="h-1.5 w-1.5 rounded-full bg-orange" />
                Featured work
              </span>
            </div>

            {/* Details */}
            <div className="relative flex-1">
              <h3 className="text-xl font-bold tracking-tight text-white transition-colors duration-300 group-hover:text-orange sm:text-2xl">
                {project.title}
              </h3>

              <p className="mt-4 text-sm leading-7 text-muted/75 sm:text-[15px]">
                {project.desc}
              </p>
            </div>

            {/* Technologies */}
            <div className="relative mt-8">
              <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-muted/45">
                Technologies
              </p>

              <div className="flex flex-wrap gap-2">
                {project.tech.map((technology) => (
                  <span
                    key={technology}
                    className="rounded-lg border border-white/10 bg-white/[0.06] px-3 py-1.5 text-[11px] font-medium text-muted/80 transition-colors duration-300 group-hover:border-violet/30 group-hover:bg-violet/10"
                  >
                    {technology}
                  </span>
                ))}
              </div>
            </div>

            {/* Footer */}
            <div className="relative mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
              <span className="text-xs font-medium text-muted/40">
                Explore project
              </span>

              <div className="flex items-center gap-4">
                {project.repo && (
                  <a
                    href={project.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${project.title} source code`}
                    className="inline-flex items-center gap-2 text-xs font-semibold text-muted/70 transition-colors hover:text-white"
                  >
                    <FaGithub size={15} />
                    Code
                  </a>
                )}

                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${project.title} live demo`}
                    className="inline-flex items-center gap-2 rounded-full bg-linear-to-r from-orange to-pink px-4 py-2.5 text-xs font-semibold text-white shadow-md shadow-pink/20 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-pink/30"
                  >
                    Live Demo
                    <FaArrowUpRightFromSquare size={11} />
                  </a>
                )}
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
