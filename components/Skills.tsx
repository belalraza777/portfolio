"use client";
import { motion } from "framer-motion";
import { skills } from "@/data/skills";
import Title from "./Title";

export default function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-5xl px-6 py-20">
      <Title first="My" accent="Skills" sub="Tools I work with." />

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {skills.map((s, i) => (
          <motion.div
            key={s.group}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.05 }}
            className="glass p-6"
          >
            <h3 className="font-bold">{s.group}</h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {s.items.map((item) => (
                <span key={item} className="rounded-full bg-white/10 px-3 py-1 text-xs">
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