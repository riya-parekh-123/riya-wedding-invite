import { useEffect, useRef, useState } from "react";

const CONFETTI_COLORS = [
  "#5E2A3A", // Deep Wine
  "#BFA065", // Brushed Gold
  "#E6CA8F", // Champagne Gold
  "#6E8075", // Muted Sage
  "#D49AA4", // Blush Rose
  "#9E4B60", // Soft Berry
];

export default function ScratchDateCard({ onReveal }) {
  const cardRef = useRef(null);
  const scratchCanvasRef = useRef(null);
  const confettiCanvasRef = useRef(null);
  const isDrawingRef = useRef(false);
  const hasRevealedRef = useRef(false);
  const burstOriginRef = useRef({ x: 0, y: 0 });

  const [revealed, setRevealed] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);

  // Gold foil layer draw karna
  useEffect(() => {
    const canvas = scratchCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const { width, height } = canvas;

    const grad = ctx.createLinearGradient(0, 0, width, height);
    grad.addColorStop(0, "#D9BE84");
    grad.addColorStop(0.5, "#BFA065");
    grad.addColorStop(1, "#A68446");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    ctx.fillStyle = "rgba(255, 255, 255, 0.18)";
    for (let i = 0; i < 65; i++) {
      ctx.beginPath();
      ctx.arc(
        Math.random() * width,
        Math.random() * height,
        Math.random() * 2,
        0,
        Math.PI * 2
      );
      ctx.fill();
    }

    ctx.fillStyle = "#FAF6F0";
    ctx.font = '500 13px "Montserrat", sans-serif';
    ctx.textAlign = "center";
    ctx.fillText("SCRATCH TO REVEAL THE DATE", width / 2, height / 2 + 5);
  }, []);

  // Balloon-pop / Confetti burst animation
  useEffect(() => {
    if (!showConfetti) return;
    const canvas = confettiCanvasRef.current;
    if (!canvas) return;

    const dpr = window.devicePixelRatio || 1;
    const width = window.innerWidth;
    const height = window.innerHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;

    const ctx = canvas.getContext("2d");
    ctx.scale(dpr, dpr);

    const { x: originX, y: originY } = burstOriginRef.current;

    const particles = Array.from({ length: 110 }, () => {
      const angle = Math.random() * Math.PI * 2;
      const speed = 4.5 + Math.random() * 10.5;
      return {
        x: originX,
        y: originY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 3.5, // Halka upar ki taraf pop effect
        size: 5 + Math.random() * 6,
        color:
          CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
        shape: Math.random() > 0.35 ? "rect" : "circle",
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.28,
        wobble: Math.random() * Math.PI * 2,
        wobbleSpeed: 0.08 + Math.random() * 0.08,
        alpha: 1,
        decay: 0.008 + Math.random() * 0.007,
      };
    });

    let animId;
    const animate = () => {
      ctx.clearRect(0, 0, width, height);
      let alive = false;

      for (const p of particles) {
        if (p.alpha <= 0) continue;
        alive = true;

        p.vx *= 0.96;
        p.vy = p.vy * 0.96 + 0.24; // Burst ke baad smooth gravity fall
        p.wobble += p.wobbleSpeed;
        p.x += p.vx + Math.sin(p.wobble) * 0.7;
        p.y += p.vy;
        p.rotation += p.rotationSpeed;
        p.alpha -= p.decay;

        ctx.save();
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.fillStyle = p.color;

        if (p.shape === "rect") {
          const flip = Math.cos(p.wobble);
          ctx.fillRect(-p.size / 2, (-p.size * 0.35) * flip, p.size, p.size * 0.55);
        } else {
          ctx.beginPath();
          ctx.arc(0, 0, p.size * 0.36, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      if (alive) {
        animId = requestAnimationFrame(animate);
      } else {
        setShowConfetti(false);
      }
    };

    animId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animId);
  }, [showConfetti]);

  const getPos = (e) => {
    const canvas = scratchCanvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    return {
      x: ((clientX - rect.left) / rect.width) * canvas.width,
      y: ((clientY - rect.top) / rect.height) * canvas.height,
    };
  };

  const triggerReveal = () => {
    if (hasRevealedRef.current) return;
    hasRevealedRef.current = true;
    isDrawingRef.current = false;

    if (cardRef.current) {
      const rect = cardRef.current.getBoundingClientRect();
      burstOriginRef.current = {
        x: rect.left + rect.width / 2,
        y: rect.top + rect.height / 2,
      };
    }

    setRevealed(true);
    setShowConfetti(true);
    if (onReveal) onReveal();
  };

  const scratch = (e) => {
    if (!isDrawingRef.current || hasRevealedRef.current) return;
    const canvas = scratchCanvasRef.current;
    const ctx = canvas.getContext("2d");
    const { x, y } = getPos(e);

    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(x, y, 24, 0, Math.PI * 2);
    ctx.fill();

    const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    let cleared = 0;
    for (let i = 3; i < pixels.length; i += 16) {
      if (pixels[i] === 0) cleared++;
    }
    const percent = (cleared / (pixels.length / 16)) * 100;
    if (percent > 42) triggerReveal();
  };

  const handleStart = (e) => {
    isDrawingRef.current = true;
    scratch(e);
  };

  const handleEnd = () => {
    isDrawingRef.current = false;
  };

  return (
    <>
      <div
        ref={cardRef}
        className="relative mx-auto w-full max-w-sm overflow-hidden rounded-xl border border-gold/60 bg-white/80 p-6 shadow-sm"
      >
        {/* Revealed Date Content */}
        <div className="flex flex-col items-center justify-center py-2 text-center">
          <span className="font-sans text-[11px] uppercase tracking-[0.25em] text-sage">
            Tuesday
          </span>
          <p className="mt-1 font-serif text-3xl font-semibold text-wine">
            26th January 2027
          </p>
          <p className="mt-1 font-sans text-[11px] uppercase tracking-[0.2em] text-espresso/70">
            Soni Samaj Wadi, Jamnagar
          </p>
        </div>

        {/* Scratch Foil Canvas */}
        {!revealed && (
          <canvas
            ref={scratchCanvasRef}
            width={360}
            height={130}
            onMouseDown={handleStart}
            onMouseUp={handleEnd}
            onMouseLeave={handleEnd}
            onMouseMove={scratch}
            onTouchStart={handleStart}
            onTouchEnd={handleEnd}
            onTouchMove={scratch}
            className="absolute inset-0 h-full w-full cursor-pointer touch-none"
          />
        )}
      </div>

      {/* Fullscreen Confetti Burst Overlay */}
      {showConfetti && (
        <canvas
          ref={confettiCanvasRef}
          className="pointer-events-none fixed inset-0 z-50"
        />
      )}
    </>
  );
}