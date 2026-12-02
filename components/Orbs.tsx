
/*
  Orbs component
  Orbs means "orbits" and is a set of animated orbs that create a dynamic background.
  A set of animated orbs that create a dynamic background.
*/


"use client";

import { motion, useReducedMotion } from "framer-motion";

type Orb = {
  className: string;
  color: string;
  opacity: number;
  x: number;
  y: number;
  scale: number;
  duration: number;
  delay: number;
};

const ORBS: Orb[] = [
  { className: "-left-40 top-1/3 h-[500px] w-[500px]",              color: "#e8a15f", opacity: 0.55, x:  40, y: -30, scale: 1.15, duration: 12, delay: 0    },
  { className: "-right-32 -top-32 h-[420px] w-[420px]",            color: "#6b3fe0", opacity: 0.50, x: -30, y:  40, scale: 1.10, duration: 14, delay: 0.8  },
  { className: "left-1/2 top-1/2 h-80 w-80",                       color: "#6b3fe0", opacity: 0.50, x:  50, y:  50, scale: 1.20, duration: 10, delay: 1.6  },
  { className: "bottom-[-160px] left-1/3 h-[460px] w-[460px]",     color: "#e8a15f", opacity: 0.50, x: -40, y: -40, scale: 1.10, duration: 16, delay: 0.4  },
  { className: "bottom-[-100px] -right-24 h-[360px] w-[360px]",    color: "#6b3fe0", opacity: 0.45, x: -25, y:  30, scale: 1.25, duration: 13, delay: 2.2  },
  { className: "left-[45%] top-[15%] h-56 w-56",                   color: "#f2c48d", opacity: 0.40, x:  30, y: -40, scale: 1.30, duration: 11, delay: 1.2  },
];

const NOISE =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='220'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";

export default function Orbs() {
  const reduce = useReducedMotion();

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#0b0710]"
    >
      {/* ambient top wash */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(107,63,224,0.16),transparent_60%)]" />

      {ORBS.map((o, i) => (
        <motion.div
          key={i}
          className={`absolute rounded-full blur-[100px] will-change-transform ${o.className}`}
          style={{
            opacity: o.opacity,
            background: `radial-gradient(circle at 30% 30%, ${o.color}, transparent 70%)`,
          }}
          animate={
            reduce
              ? undefined
              : {
                  x: [0, o.x, 0],
                  y: [0, o.y, 0],
                  scale: [1, o.scale, 1],
                }
          }
          transition={{
            duration: o.duration,
            delay: o.delay,
            repeat: Infinity,
            ease: "easeInOut",
            times: [0, 0.5, 1],
          }}
        />
      ))}

      {/* film grain — kills the "flat CSS gradient" look */}
      <div
        className="absolute inset-0 opacity-[0.06] mix-blend-overlay"
        style={{ backgroundImage: NOISE }}
      />

      {/* vignette — pulls focus to the content */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,rgba(0,0,0,0.55))]" />
    </div>
  );
}