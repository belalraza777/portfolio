"use client";
import { motion } from "framer-motion";
import { projects } from "@/data/projects";
import Title from "./Title";

export default function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-5xl px-6 py-20">
     <Title first="My" accent="Projects" sub="Things I have built." />

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {projects.map((p, i) => (
          <motion.div
            key={p.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="glass flex flex-col p-6 transition hover:-translate-y-1"
          >
            <h3 className="text-xl font-bold">{p.title}</h3>
            <p className="mt-2 flex-1 font-medium text-muted">{p.desc}</p>

            <div className="mt-4 flex flex-wrap gap-2">
              {p.tech.map((t) => (
                <span key={t} className="rounded-full bg-white/10 px-3 py-1 text-xs">
                  {t}
                </span>
              ))}
            </div>

            <div className="mt-5 flex gap-4 text-sm font-semibold">
              {p.live && (
                <a href={p.live} target="_blank" className="text-orange hover:underline">
                  Live
                </a>
              )}
              {p.repo && (
                <a href={p.repo} target="_blank" className="hover:underline">
                  GitHub
                </a>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}