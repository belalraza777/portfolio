"use client";
import { useState } from "react";
import { FaBars, FaXmark, FaDownload } from "react-icons/fa6";
import { profile } from "@/data/profile";
import Resume from "./Resume";

const links = ["Projects", "Skills", "About", "Contact"];

export default function Navbar() {
    const [open, setOpen] = useState(false);

    return (
        <header className="sticky top-4 z-50 mx-auto mt-4 max-w-5xl px-4">
            <nav className="glass flex items-center justify-between px-5 py-3 shadow-lg shadow-black/20">
                <a href="#" className="text-xl font-extrabold">
                    <span className="bg-linear-to-r from-orange to-pink bg-clip-text text-transparent">
                        {profile.name}
                    </span>
                </a>

                {/* Desktop links */}
                <div className="hidden items-center gap-8 md:flex">
                    {links.map((l) => (
                        <a
                            key={l}
                            href={`#${l.toLowerCase()}`}
                            className="group relative text-sm font-medium text-white/90 hover:text-white"
                        >
                            {l}
                            <span className="absolute -bottom-1 left-0 h-0.5 w-0 bg-linear-to-r from-orange to-pink transition-all duration-300 group-hover:w-full" />
                        </a>
                    ))}
                    <Resume className="btn-main inline-flex items-center gap-2 px-4 py-2 text-sm">
                        <FaDownload size={12} /> Resume
                    </Resume>
                </div>

                {/* Mobile menu button */}
                <button
                    onClick={() => setOpen(!open)}
                    aria-label="Toggle menu"
                    className="md:hidden"
                >
                    {open ? <FaXmark size={22} /> : <FaBars size={22} />}
                </button>
            </nav>

            {/* Mobile menu */}
            {open && (
                <div className="glass mt-2 flex flex-col gap-4 p-5 md:hidden">
                    {links.map((l) => (
                        <a
                            key={l}
                            href={`#${l.toLowerCase()}`}
                            onClick={() => setOpen(false)}
                            className="font-medium text-white/90 hover:text-white"
                        >
                            {l}
                        </a>
                    ))}
                    <a href={profile.resume} download className="btn-main text-center">
                        Download Resume
                    </a>
                </div>
            )}
        </header>
    );
}