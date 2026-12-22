import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import LiveBackground from "./LiveBackground";

export default function EnvelopeIntro({ onOpen }) {
  const [opening, setOpening] = useState(false);

  const handleOpen = () => {
    setOpening(true);
    setTimeout(() => onOpen(), 850);
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 1 }}
        animate={{ opacity: opening ? 0 : 1, scale: opening ? 1.05 : 1 }}
        transition={{ duration: 0.8, ease: "easeInOut" }}
        className="live-silk-bg fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden px-4"
      >
        {/* Live Background (Orbs, Sparkles & Petals) */}
        <LiveBackground />

        {/* Main Content Wrapper */}
        <div className="relative z-10 flex w-full max-w-md flex-col items-center text-center">
          {/* Envelope Box ke Bahar: Bold Tagline & Couple Name */}
          <div className="mb-7 flex flex-col items-center">
            <p className="font-serif text-sm font-bold uppercase tracking-[0.26em] text-sage sm:text-base">
              From Strangers To Soulmates
            </p>
            <h1 className="mt-2 font-script text-5xl text-wine drop-shadow-[0_1px_1px_rgba(255,255,255,0.65)] sm:text-6xl">
              Riya{" "}
              <span className="mx-1.5 text-4xl text-gold sm:text-5xl">
                &amp;
              </span>{" "}
              Avsar
            </h1>
          </div>

          {/* Closed Luxury Envelope Box */}
          <div className="relative flex h-64 w-full flex-col items-center justify-end overflow-hidden rounded-2xl border border-gold/45 bg-[#FCF7F2]/95 pb-6 shadow-[0_20px_50px_rgba(94,42,58,0.14)] sm:h-72">
            {/* Subtle Inner Gold Border */}
            <div className="pointer-events-none absolute inset-2.5 z-10 rounded-xl border border-gold/25" />

            {/* Envelope V-Flap & Fold Lines */}
            <svg
              viewBox="0 0 400 260"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-0 h-full w-full"
              aria-hidden="true"
            >
              <line
                x1="0"
                y1="260"
                x2="165"
                y2="128"
                stroke="#BFA065"
                strokeOpacity="0.22"
                strokeWidth="1"
              />
              <line
                x1="400"
                y1="260"
                x2="235"
                y2="128"
                stroke="#BFA065"
                strokeOpacity="0.22"
                strokeWidth="1"
              />
              <polygon
                points="0,0 200,132 400,0"
                fill="#F4E8DC"
                fillOpacity="0.92"
              />
              <polyline
                points="0,0 200,132 400,0"
                fill="none"
                stroke="#BFA065"
                strokeOpacity="0.55"
                strokeWidth="1.2"
              />
            </svg>

            {/* Heart-Shaped Gold Wax Seal */}
            <div className="absolute left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-1/2">
              <motion.button
                type="button"
                onClick={handleOpen}
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.94 }}
                animate={opening ? { scale: 1.25, opacity: 0 } : {}}
                className="group relative flex h-24 w-28 cursor-pointer items-center justify-center focus:outline-none"
                aria-label="Tap the heart seal to open invitation"
              >
                <svg
                  viewBox="0 0 120 112"
                  className="h-full w-full drop-shadow-[0_10px_18px_rgba(94,42,58,0.28)]"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient
                      id="goldHeartWax"
                      x1="0%"
                      y1="0%"
                      x2="100%"
                      y2="100%"
                    >
                      <stop offset="0%" stopColor="#E4CB95" />
                      <stop offset="50%" stopColor="#BFA065" />
                      <stop offset="100%" stopColor="#8E6E36" />
                    </linearGradient>
                  </defs>

                  {/* Outer Wax Heart */}
                  <path
                    d="M60 104 C54 98 10 68 10 36 C10 17 24 6 40 6 C50 6 57 12 60 19 C63 12 70 6 80 6 C96 6 110 17 110 36 C110 68 66 98 60 104 Z"
                    fill="url(#goldHeartWax)"
                    stroke="#DFC388"
                    strokeWidth="2.8"
                  />

                  {/* Embossed Inner Heart Ridge */}
                  <path
                    d="M60 104 C54 98 10 68 10 36 C10 17 24 6 40 6 C50 6 57 12 60 19 C63 12 70 6 80 6 C96 6 110 17 110 36 C110 68 66 98 60 104 Z"
                    transform="translate(60, 54) scale(0.83) translate(-60, -54)"
                    fill="none"
                    stroke="#F9F2EC"
                    strokeOpacity="0.5"
                    strokeWidth="1.5"
                  />
                </svg>

                {/* Cursive RA Monogram Centered Inside Heart */}
                <span className="pointer-events-none absolute inset-0 flex items-center justify-center pb-3 font-script text-3xl tracking-wide text-[#F9F2EC] drop-shadow">
                  RA
                </span>
              </motion.button>
            </div>

            {/* Tap Prompt Inside Bottom of Envelope */}
            <p className="relative z-10 animate-pulse font-sans text-[11px] font-medium uppercase tracking-[0.25em] text-wine/80">
              Tap the seal to open
            </p>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}