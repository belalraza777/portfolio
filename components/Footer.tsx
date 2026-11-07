
"use client";

import { useEffect, useState } from "react";
import { profile } from "@/data/profile";

const links = ["Projects", "Skills", "About", "Contact"];

export default function Footer() {
  const [year, setYear] = useState(2026);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="mx-auto max-w-5xl px-6 pb-8">
      <div className="glass flex flex-col items-center justify-between gap-4 px-6 py-5 text-sm text-muted md:flex-row">
        <p>
          © {year} {profile.name}. All rights reserved.
        </p>

        <div className="flex gap-5">
          {links.map((l) => (
            <a key={l} href={`#${l.toLowerCase()}`} className="hover:text-white">
              {l}
            </a>
          ))}
        </div>

        <div className="flex gap-5">
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="hover:text-white">GitHub</a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-white">LinkedIn</a>
          <a href={`mailto:${profile.email}`} className="hover:text-white">Email</a>
          <a href="#" className="hover:text-white">↑ Top</a>
        </div>
      </div>
    </footer>
  );
}
