
"use client";

import { motion, useReducedMotion } from "framer-motion";

const orbs = [
  {
    color: "bg-violet-600/35",
    size: "h-[650px] w-[650px]",
    position: "-left-48 -top-40",
    duration: 14,
    x: [0, 180, 80, 0],
    y: [0, 100, 220, 0],
  },
  {
    color: "bg-fuchsia-500/25",
    size: "h-[550px] w-[550px]",
    position: "-right-40 top-[10%]",
    duration: 17,
    x: [0, -180, -80, 0],
    y: [0, 180, -80, 0],
  },
  {
    color: "bg-orange-500/20",
    size: "h-[600px] w-[600px]",
    position: "bottom-[-250px] left-[25%]",
    duration: 20,
    x: [0, 150, -150, 0],
    y: [0, -150, -50, 0],
  },
];

export default function Background() {
  const reduceMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#0b0710]"
    >
      {/* Animated glowing orbs */}
      {orbs.map((orb, i) => (
        <motion.div
          key={i}
          className={`absolute ${orb.position} ${orb.size} ${orb.color} rounded-full blur-[90px]`}
          animate={
            reduceMotion
              ? { opacity: 0.9 }
              : {
                  x: orb.x,
                  y: orb.y,
                  scale: [1, 1.25, 0.85, 1],
                  opacity: [0.8, 1, 0.65, 0.8],
                }
          }
          transition={{
            duration: orb.duration,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Clear grid */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(190,160,255,0.12) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(190,160,255,0.12) 1px, transparent 1px)
          `,
          backgroundSize: "52px 52px",
          maskImage:
            "radial-gradient(ellipse 90% 85% at 50% 40%, black 35%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 90% 85% at 50% 40%, black 35%, transparent 100%)",
        }}
      />

      {/* Grid center glow */}
      <div
        className="absolute inset-0 opacity-50"
        style={{
          backgroundImage:
            "radial-gradient(circle at 50% 35%, rgba(107,63,224,0.16), transparent 65%)",
        }}
      />

      {/* Animated ambient light */}
      {!reduceMotion && (
        <motion.div
          className="absolute inset-0"
          animate={{ opacity: [0.3, 0.65, 0.3] }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          style={{
            background:
              "radial-gradient(ellipse at 50% 50%, rgba(107,63,224,0.12), transparent 65%)",
          }}
        />
      )}

      {/* Edge vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_25%,rgba(11,7,16,0.5)_100%)]" />
    </div>
  );
}
