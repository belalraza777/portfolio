"use client";
import { motion } from "framer-motion";

const orbs = [
  { cls: "-left-40 top-1/3 h-[500px] w-[500px] bg-[#e8a15f] opacity-60", x: 40, y: -30, t: 12 },
  { cls: "-right-32 -top-32 h-[400px] w-[400px] bg-[#e8a15f] opacity-50", x: -30, y: 40, t: 14 },
  { cls: "left-1/2 top-1/2 h-72 w-72 bg-[#6b3fe0] opacity-60", x: 50, y: 50, t: 10 },
  { cls: "bottom-[-150px] left-1/3 h-[420px] w-[420px] bg-[#6b3fe0] opacity-60", x: -40, y: -40, t: 16 },
];

export default function Orbs() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {orbs.map((o, i) => (
        <motion.div
          key={i}
          className={`absolute rounded-full blur-3xl ${o.cls}`}
          animate={{ x: [0, o.x, 0], y: [0, o.y, 0] }}
          transition={{ duration: o.t, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
    </div>
  );
}