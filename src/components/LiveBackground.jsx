import { memo } from "react";

const SPARKLES = [
  { left: "8%", top: "24%", size: 4, duration: "11s", delay: "-2s", driftX: "14px" },
  { left: "16%", top: "78%", size: 5, duration: "13s", delay: "-6s", driftX: "-16px" },
  { left: "24%", top: "48%", size: 3.5, duration: "10s", delay: "-4s", driftX: "18px" },
  { left: "33%", top: "86%", size: 4.5, duration: "14s", delay: "-8s", driftX: "-12px" },
  { left: "41%", top: "30%", size: 3, duration: "9s", delay: "-1s", driftX: "12px" },
  { left: "49%", top: "66%", size: 5, duration: "12s", delay: "-7s", driftX: "-20px" },
  { left: "58%", top: "22%", size: 4, duration: "11s", delay: "-5s", driftX: "16px" },
  { left: "66%", top: "80%", size: 3.5, duration: "13s", delay: "-3s", driftX: "-14px" },
  { left: "74%", top: "42%", size: 5, duration: "15s", delay: "-9s", driftX: "18px" },
  { left: "82%", top: "74%", size: 4, duration: "10s", delay: "-2s", driftX: "-18px" },
  { left: "90%", top: "34%", size: 3.5, duration: "12s", delay: "-6s", driftX: "12px" },
  { left: "94%", top: "84%", size: 4.5, duration: "14s", delay: "-10s", driftX: "-16px" },
  { left: "12%", top: "58%", size: 3, duration: "11s", delay: "-7s", driftX: "14px" },
  { left: "62%", top: "54%", size: 4, duration: "12s", delay: "-4s", driftX: "-12px" },
];

const PETALS = [
  { left: "7%", size: 16, duration: "16s", delay: "-3s", drift: "48px", opacity: 0.36, color: "#D4A5A5" },
  { left: "18%", size: 13, duration: "19s", delay: "-11s", drift: "-38px", opacity: 0.32, color: "#D9BE84" },
  { left: "29%", size: 15, duration: "17s", delay: "-6s", drift: "44px", opacity: 0.3, color: "#9BB0A3" },
  { left: "41%", size: 12, duration: "21s", delay: "-14s", drift: "-42px", opacity: 0.34, color: "#C996A0" },
  { left: "54%", size: 17, duration: "18s", delay: "-2s", drift: "36px", opacity: 0.3, color: "#D9BE84" },
  { left: "65%", size: 14, duration: "20s", delay: "-9s", drift: "-46px", opacity: 0.35, color: "#D4A5A5" },
  { left: "76%", size: 15, duration: "17s", delay: "-12s", drift: "40px", opacity: 0.28, color: "#9BB0A3" },
  { left: "86%", size: 13, duration: "19s", delay: "-5s", drift: "-36px", opacity: 0.36, color: "#C996A0" },
  { left: "93%", size: 16, duration: "22s", delay: "-16s", drift: "-44px", opacity: 0.32, color: "#D9BE84" },
  { left: "47%", size: 14, duration: "20s", delay: "-8s", drift: "52px", opacity: 0.28, color: "#D4A5A5" },
];

function LiveBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* Soft ambient drifting color orbs */}
      <div
        className="live-bg-anim absolute -top-24 -left-24 h-80 w-80 rounded-full bg-[#DFC48C]/30 blur-3xl sm:h-[26rem] sm:w-[26rem]"
        style={{ animation: "orbDriftA 16s ease-in-out infinite" }}
      />
      <div
        className="live-bg-anim absolute top-1/3 -right-24 h-72 w-72 rounded-full bg-[#B9CBC0]/30 blur-3xl sm:h-96 sm:w-96"
        style={{ animation: "orbDriftB 19s ease-in-out infinite" }}
      />
      <div
        className="live-bg-anim absolute -bottom-24 left-1/4 h-72 w-72 rounded-full bg-[#D9A9B2]/25 blur-3xl sm:h-96 sm:w-96"
        style={{ animation: "orbDriftA 22s ease-in-out infinite reverse" }}
      />

      {/* Floating golden shimmer sparkles */}
      {SPARKLES.map((s, idx) => (
        <span
          key={`sparkle-${idx}`}
          className="live-bg-anim absolute rounded-full bg-[#C9A45C] shadow-[0_0_8px_rgba(201,164,92,0.75)]"
          style={{
            left: s.left,
            top: s.top,
            width: `${s.size}px`,
            height: `${s.size}px`,
            opacity: 0,
            "--drift-x": s.driftX,
            animation: `sparkleFloat ${s.duration} ease-in-out ${s.delay} infinite both`,
          }}
        />
      ))}

      {/* Drifting delicate petals */}
      {PETALS.map((p, idx) => (
        <svg
          key={`petal-${idx}`}
          viewBox="0 0 24 24"
          className="live-bg-anim absolute"
          style={{
            left: p.left,
            top: "-6%",
            width: `${p.size}px`,
            height: `${p.size}px`,
            opacity: 0,
            "--petal-drift": p.drift,
            "--petal-opacity": p.opacity,
            animation: `petalFall ${p.duration} linear ${p.delay} infinite both`,
          }}
        >
          <path
            d="M12 2C7 6 4 12 12 22C20 12 17 6 12 2Z"
            fill={p.color}
          />
        </svg>
      ))}
    </div>
  );
}

export default memo(LiveBackground);