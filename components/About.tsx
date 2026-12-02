"use client";
import { motion, useReducedMotion } from "framer-motion";
import { FaGraduationCap } from "react-icons/fa6";
import { profile } from "@/data/profile";
import Title from "./Title";

export default function About() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="about" className="mx-auto max-w-5xl px-6 py-20">
      <Title first="About" accent="Me" />

      <div className="mt-10 grid gap-8 md:grid-cols-2">
        {/* Left: bio */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, x: -24 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="flex items-center"
        >
          <p className="border-l-2 border-orange/60 pl-5 text-lg font-medium leading-relaxed text-white/90 sm:pl-7">
            {profile.about}
          </p>
        </motion.div>

        {/* Right: education timeline */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, x: 24 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: "easeOut", delay: 0.08 }}
          whileHover={reduceMotion ? undefined : { y: -4 }}
          className="glass glass-interactive p-6 md:p-8"
        >
          <h3 className="flex items-center gap-2 text-xl font-bold">
            <FaGraduationCap className="text-orange" /> Education
          </h3>

          <ul className="mt-6 space-y-6 border-l-2 border-white/20 pl-6">
            {profile.education.map((e) => (
              <li key={e.school} className="relative">
                <span className="absolute -left-[31px] top-1.5 h-3 w-3 rounded-full bg-linear-to-r from-orange to-pink" />
                <p className="text-sm font-semibold text-orange">{e.year}</p>
                <p className="mt-1 font-bold">{e.degree}</p>
                <p className="text-sm font-medium text-white/80">{e.school}</p>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}