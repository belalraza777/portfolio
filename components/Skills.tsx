"use client";
import { motion, useReducedMotion } from "framer-motion";
import { skills } from "@/data/skills";
import Title from "./Title";

export default function Skills() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="skills" className="mx-auto max-w-5xl px-6 py-20">
      <Title first="My" accent="Skills" sub="Tools I work with." />

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {skills.map((s, i) => (
          <motion.div
            key={s.group}
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, delay: Math.min(i * 0.07, 0.28) }}
            whileHover={reduceMotion ? undefined : { y: -4 }}
            className="glass glass-interactive p-6"
          >
            <h3 className="font-bold transition-colors duration-200 hover:text-orange">
              {s.group}
            </h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {s.items.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-white/10 bg-white/[0.06] px-3 py-1.5 text-xs font-medium text-white/80 transition-colors duration-200 hover:border-orange/30 hover:bg-orange/10 hover:text-white"
                >
                  {item}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}