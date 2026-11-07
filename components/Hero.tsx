
import { FaDownload, FaArrowRight } from "react-icons/fa6";
import { profile } from "@/data/profile";
import Socials from "./Socials";
import Resume from "./Resume";

export default function Hero() {
  return (
    <section className="relative isolate mx-auto flex min-h-[85svh] max-w-5xl items-center overflow-hidden px-6 py-16">

      {/* Ambient background glow */}
      <div className="pointer-events-none absolute -left-40 top-20 -z-10 h-80 w-80 rounded-full bg-pink/10 blur-[120px]" />
      <div className="pointer-events-none absolute -right-20 bottom-10 -z-10 h-80 w-80 rounded-full bg-orange/10 blur-[120px]" />

      <div className="w-full">

        {/* Availability */}
        <div className="fade-up inline-flex items-center gap-3 glass px-4 py-2 text-sm text-muted">
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute h-full w-full animate-ping rounded-full bg-green-400 opacity-60" />
            <span className="relative h-2.5 w-2.5 rounded-full bg-green-400" />
          </span>
          {profile.status}
        </div>

        {/* Heading */}
        <h1
          className="fade-up mt-7 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl md:text-6xl"
          style={{ animationDelay: "0.1s" }}
        >
          Hi, I'm{" "}
          <span className="shine inline-block bg-linear-to-r from-orange via-pink to-orange bg-clip-text text-transparent">
            {profile.name}
          </span>
        </h1>

        {/* Role and tagline */}
        <div className="fade-up mt-5" style={{ animationDelay: "0.2s" }}>
          <p className="text-xl font-bold tracking-tight sm:text-2xl md:text-3xl">
            {profile.role}
          </p>

          <p className="mt-4 max-w-xl text-sm leading-7 text-muted sm:text-base">
            {profile.tagline}
          </p>
        </div>

        {/* Actions */}
        <div
          className="fade-up mt-8 flex flex-wrap gap-4"
          style={{ animationDelay: "0.3s" }}
        >
          <a href="#projects" className="btn-main group inline-flex items-center gap-2">
            Explore My Work
            <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
          </a>

          <Resume className="btn-glass inline-flex items-center gap-2">
            <FaDownload />
            Download Resume
          </Resume>
        </div>

        {/* Social links */}
        <div
          className="fade-up mt-9 border-t border-white/15 pt-6"
          style={{ animationDelay: "0.4s" }}
        >
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-muted/80">
            Let's Connect
          </p>
          <Socials />
        </div>

      </div>
    </section>
  );
}
