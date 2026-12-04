"use client";

import { motion, useReducedMotion } from "framer-motion";
import { FaEnvelope, FaGithub, FaLinkedin, FaPhone } from "react-icons/fa6";
import { profile } from "@/data/profile";
import Title from "./Title";

export default function Contact() {
  const reduceMotion = useReducedMotion();
  const details = [
    { label: "Email", value: profile.email, href: `mailto:${profile.email}`, Icon: FaEnvelope },
    { label: "Phone", value: profile.phone, href: `tel:${profile.phone.replace(/\s/g, "")}`, Icon: FaPhone },
  ];

  return (
    <section id="contact" className="mx-auto max-w-5xl px-6 py-20">
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 20 }}
        whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.55, ease: "easeOut" }}
        className="glass p-8 text-center md:p-12"
      >
        <Title
          first="Get In"
          accent="Touch"
          center
          sub="I'm looking for Full Stack and Backend roles. Send me a message and I will reply soon."
        />

        <div className="mx-auto mt-8 grid max-w-xl gap-4 sm:grid-cols-2">
          {details.map(({ label, value, href, Icon }, i) => (
            <motion.a
              key={label}
              href={href}
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              whileHover={reduceMotion ? undefined : { y: -4 }}
              whileTap={reduceMotion ? undefined : { scale: 0.98 }}
              className="glass glass-interactive flex items-center gap-4 p-4 text-left"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-linear-to-r from-orange to-pink">
                <Icon />
              </span>
              <span className="min-w-0">
                <span className="block text-sm font-medium text-white/80">{label}</span>
                <span className="block truncate font-semibold">{value}</span>
              </span>
            </motion.a>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <a
            href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}`}
            className="btn-main inline-flex items-center gap-2"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaEnvelope /> Email Me
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-glass inline-flex items-center gap-2"
          >
            <FaGithub /> GitHub
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-glass inline-flex items-center gap-2"
          >
            <FaLinkedin /> LinkedIn
          </a>
        </div>
      </motion.div>
    </section>
  );
}