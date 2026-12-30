import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Volume2, VolumeX } from "lucide-react";
import EnvelopeIntro from "./components/EnvelopeIntro";
import ScratchDateCard from "./components/ScratchDateCard";
import PhotoAlbum from "./components/PhotoAlbum";
import LiveBackground from "./components/LiveBackground";

const MAP_LINK = "https://maps.app.goo.gl/E7U4u8pCx5mXRGBa6?g_st=awb";
const WHATSAPP_NUMBER = "917096958124";

const EVENTS = [
  {
    name: "Mandvo",
    date: "Monday · 25th January 2027",
    time: "4:00 PM onwards",
    venue: "Soni Samaj Wadi, Jamnagar",
    image: "/images/mandvo.png",
    mapUrl: MAP_LINK,
  },
  {
    name: "Mamera",
    date: "Monday · 25th January 2027",
    time: "6:00 PM onwards",
    venue: "Soni Samaj Wadi, Jamnagar",
    image: "/images/mamera.png",
    mapUrl: MAP_LINK,
  },
  {
    name: "Jan Aagman",
    date: "Tuesday · 26th January 2027",
    time: "8:00 AM onwards",
    venue: "Soni Samaj Wadi, Jamnagar",
    image: "/images/jan-aagman.png",
    mapUrl: MAP_LINK,
  },
  {
    name: "Wedding",
    date: "Tuesday · 26th January 2027",
    time: "12:30 PM onwards",
    venue: "Soni Samaj Wadi, Jamnagar",
    image: "/images/wedding.png",
    mapUrl: MAP_LINK,
  },
];


function useCountdown(targetDate) {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const update = () => {
      const diff = new Date(targetDate).getTime() - Date.now();
      if (diff <= 0) return setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / (1000 * 60)) % 60),
        seconds: Math.floor((diff / 1000) % 60),
      });
    };
    update();
    const timer = setInterval(update, 1000);
    return () => clearInterval(timer);
  }, [targetDate]);

  return timeLeft;
}

export default function App() {
  const [isOpened, setIsOpened] = useState(false);
  const [dateRevealed, setDateRevealed] = useState(false);
  const [guestName, setGuestName] = useState("");
  const [blessing, setBlessing] = useState("");
  const countdown = useCountdown("2027-01-26T12:30:00+05:30");

  const audioRef = useRef(null);
const [isMuted, setIsMuted] = useState(false);

// Seal tap hone ke saath hi music start hoga (mobile browsers ke liye user-tap par call zaroori hota hai)
const handleOpenInvite = () => {
  setIsOpened(true);
  const audio = audioRef.current;
  if (audio) {
    audio.volume = 0.85; // Soft background volume (0.0 se 1.0 ke beech)
    audio.play().catch(() => {
      // Agar phone browser autoplay rok de, toh icon muted state mein rahega
      setIsMuted(true);
    });
  }
};

// Niche wale clickable icon se Sound ON / OFF
const toggleSound = () => {
  const audio = audioRef.current;
  if (!audio) return;

  if (audio.paused || isMuted) {
    audio.muted = false;
    audio.play().catch(() => {});
    setIsMuted(false);
  } else {
    audio.muted = true;
    setIsMuted(true);
  }
};

// Tab/app minimize hone par music automatically pause ho jayega
useEffect(() => {
  const handleVisibilityChange = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (document.hidden) {
      audio.pause();
    } else if (isOpened && !isMuted) {
      audio.play().catch(() => {});
    }
  };
  document.addEventListener("visibilitychange", handleVisibilityChange);
  return () => document.removeEventListener("visibilitychange", handleVisibilityChange);
}, [isOpened, isMuted]);

  const handleBlessingsSubmit = (e) => {
    e.preventDefault();
    if (!guestName.trim() || !blessing.trim()) return;
    const text = `Warm wedding blessings for Riya & Avsar!\n\nFrom: ${guestName.trim()}\nMessage: ${blessing.trim()}`;
    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`,
      "_blank"
    );
  };

  return (
    <div className="relative isolate min-h-screen overflow-x-clip text-espresso">
      {/* Hamesha mounted rakhein taaki seal tap par audioRef ready mile */}
<audio
  ref={audioRef}
  src="/audio/wedding-music.mp3"
  loop
  preload="auto"
  playsInline
/>

{/* Bottom-right floating Sound ON/OFF button (sirf invite open hone ke baad) */}
{isOpened && (
  <button
    type="button"
    onClick={toggleSound}
    aria-label={isMuted ? "Turn music on" : "Mute music"}
    className="fixed bottom-5 right-5 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-gold/70 bg-[#FAF6F0]/90 text-wine shadow-[0_6px_20px_rgba(94,42,58,0.18)] backdrop-blur-sm transition hover:scale-105 active:scale-95"
  >
    {isMuted ? (
      <VolumeX className="h-5 w-5" />
    ) : (
      <Volume2 className="h-5 w-5" />
    )}
  </button>
)}
      
      {/* Live Ambient Background */}
       <LiveBackground />
      {/* 1. Envelope Wax Seal Intro */}
      {!isOpened && (
        <EnvelopeIntro onOpen={handleOpenInvite} />
       )}
      {/* 2. Sticky Pill Navigation */}
      <nav className="sticky top-4 z-40 mx-auto flex w-fit items-center gap-1 rounded-full border border-gold/40 bg-champagne/90 p-1.5 shadow-md backdrop-blur-md">
        {[
          { label: "Families", href: "#families" },
          { label: "Events", href: "#events" },
          { label: "Blessings", href: "#blessings" },
          { label: "Photos", href: "#photos" },
        ].map((item) => (
          <a
            key={item.label}
            href={item.href}
            className="rounded-full px-3.5 py-1.5 font-sans text-[10px] font-medium uppercase tracking-[0.18em] text-wine transition hover:bg-wine hover:text-champagne sm:px-4 sm:text-[11px]"
          >
            {item.label}
          </a>
        ))}
      </nav>

      {/* 3. Hero Section */}
      <header className="relative mx-auto max-w-3xl px-5 pt-10 pb-12 text-center">
        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2 font-serif text-sm font-bold tracking-widest text-wine sm:text-base">
          <span>|| Shree Ganeshay Namah ||</span>
          <span>|| Shree Butbhavani Mataji ||</span>
        </div>

        {/* Arched Radha-Krishna Frame with Soft Golden Glow */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
          className="relative mx-auto mt-8 flex justify-center"
        >
          <div className="golden-glow pointer-events-none absolute -inset-10 rounded-full" />
          <div className="relative w-[290px] rounded-t-full border-2 border-gold/75 p-1.5 shadow-[0_12px_35px_rgba(94,42,58,0.12)] sm:w-[340px]">
            <div className="aspect-[5/7] w-full overflow-hidden rounded-t-full border border-gold/40 bg-[#F6EFE4]">
              <img
                src="/images/radha-krishna.png"
                alt="Shree Radha Krishna"
                className="h-full w-full scale-[1.27] object-cover object-center"
              />
            </div>
          </div>
        </motion.div>

        <p className="mx-auto mt-8 max-w-md font-serif text-base italic leading-relaxed text-espresso/85 sm:text-lg">
          Blessed by Shree Butbhavani Maa and our beloved elders, our hearts are full
          as we invite you to be part of the wedding of
        </p>

        <h1 className="mt-4 font-script text-6xl text-wine sm:text-7xl">
          Riya <span className="font-serif text-2xl italic text-gold">weds</span> Avsar
        </h1>
      </header>

      {/* 4. Scratch Date Card & Live Countdown */}
   <section className="mx-auto max-w-2xl px-5 py-8 text-center">
     <p className="mb-4 font-sans text-[11px] uppercase tracking-[0.28em] text-sage">
       We Are Getting Married
     </p>

     <ScratchDateCard onReveal={() => setDateRevealed(true)} />

     {/* Live Countdown — Sirf Scratch Card Reveal Hone Ke Baad Aayega */}
     {dateRevealed && (
       <motion.div
         initial={{ opacity: 0, y: 18, scale: 0.96 }}
         animate={{ opacity: 1, y: 0, scale: 1 }}
         transition={{ duration: 0.7, ease: "easeOut" }}
         className="mx-auto mt-8 grid max-w-sm grid-cols-4 gap-3"
       >
         {[
           { label: "Days", value: countdown.days },
           { label: "Hours", value: countdown.hours },
           { label: "Minutes", value: countdown.minutes },
           { label: "Seconds", value: countdown.seconds },
         ].map((unit) => (
           <div key={unit.label} className="flex flex-col items-center">
             <span className="font-serif text-3xl font-medium text-wine sm:text-4xl">
               {String(unit.value).padStart(2, "0")}
             </span>
             <span className="mt-1 font-sans text-[9px] uppercase tracking-[0.2em] text-espresso/60">
               {unit.label}
             </span>
           </div>
         ))}
       </motion.div>
     )}
   </section>

      {/* 5. Our Families (Bride Upar, Groom Niche) */}
      <section id="families" className="mx-auto max-w-xl px-5 py-16 text-center">
        <p className="font-sans text-[11px] uppercase tracking-[0.28em] text-sage">
          The Heart of Our Celebration
        </p>
        <h2 className="mt-2 font-serif text-3xl uppercase tracking-[0.15em] text-wine sm:text-4xl">
          Our Families
        </h2>

        <div className="mt-10 flex flex-col items-center gap-10">
          {/* Bride Side (Top) */}
          <div>
            <h3 className="font-script text-4xl text-wine">Bride</h3>
            <p className="mt-1 font-sans text-[10px] uppercase tracking-[0.25em] text-sage">
              Daughter of
            </p>
            <p className="mt-2 font-serif text-xl italic text-espresso">
              Shri Sanjaybhai &amp; Late Vishakhaben Parekh
            </p>
            <p className="mt-1 font-sans text-[11px] uppercase tracking-[0.22em] text-espresso/65">
              Jamnagar
            </p>
          </div>

          <div className="h-[1px] w-24 bg-gold/50" />

          {/* Groom Side (Bottom) */}
          <div>
            <h3 className="font-script text-4xl text-wine">Groom</h3>
            <p className="mt-1 font-sans text-[10px] uppercase tracking-[0.25em] text-sage">
              Son of
            </p>
            <p className="mt-2 font-serif text-xl italic text-espresso">
              Shri Hareshbhai &amp; Smt. Dinaben Pankhaniya
            </p>
            <p className="mt-1 font-sans text-[11px] uppercase tracking-[0.22em] text-espresso/65">
              Junagadh
            </p>
          </div>
        </div>
      </section>

      {/* 6. Schedule of Events */}
      <section id="events" className="mx-auto max-w-2xl px-5 py-14 text-center">
        
        <h2 className="mt-2 font-serif text-3xl uppercase tracking-[0.15em] text-wine sm:text-4xl">
          Schedule of Events
        </h2>

        <div className="mt-12 space-y-20">
          {EVENTS.map((ev) => (
            <motion.article
              key={ev.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7 }}
              className="flex flex-col items-center"
            >
              <img
                src={ev.image}
                alt={ev.name}
                className="w-full max-w-md object-contain mix-blend-multiply"
              />

              <p className="mt-4 font-sans text-[11px] uppercase tracking-[0.24em] text-gold">
                {ev.date}
              </p>
              <h3 className="mt-1 font-script text-5xl text-wine">{ev.name}</h3>
              <p className="mt-2 font-serif text-lg font-medium text-espresso">
                {ev.time}
              </p>
              <p className="mt-1 font-serif text-base text-espresso/80">
                {ev.venue}
              </p>

              {/* Only Directions Button */}
              <a
                href={ev.mapUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-5 inline-flex items-center gap-2 rounded-full border border-wine/30 bg-wine px-6 py-2 font-sans text-[11px] uppercase tracking-[0.2em] text-champagne shadow-sm transition hover:bg-wine/90"
              >
                <MapPin className="h-3.5 w-3.5" />
                Directions
              </a>
            </motion.article>
          ))}
        </div>
      </section>

      {/* 7. Blessings Form (WhatsApp Redirect) */}
      <section id="blessings" className="mx-auto max-w-lg px-5 py-16 text-center">
        <p className="font-sans text-[11px] uppercase tracking-[0.28em] text-sage">
          Your Words Mean The World To Us
        </p>
        <h2 className="mt-2 font-serif text-3xl uppercase tracking-[0.15em] text-wine sm:text-4xl">
          Shower Your Blessings On Us
        </h2>

        <form
          onSubmit={handleBlessingsSubmit}
          className="mt-10 rounded-t-[160px] rounded-b-2xl border border-gold/40 bg-white/85 px-7 pt-12 pb-9 shadow-sm"
        >
          <div className="font-script text-4xl text-gold">RA</div>

          <div className="mt-6 text-left">
            <label className="font-sans text-[10px] uppercase tracking-[0.2em] text-espresso/70">
              Your Name
            </label>
            <input
              type="text"
              required
              value={guestName}
              onChange={(e) => setGuestName(e.target.value)}
              placeholder="Enter your name"
              className="mt-1.5 w-full rounded-lg border border-gold/40 bg-champagne/40 px-4 py-2.5 font-serif text-base outline-none focus:border-wine"
            />
          </div>

          <div className="mt-5 text-left">
            <label className="font-sans text-[10px] uppercase tracking-[0.2em] text-espresso/70">
              Your Blessings For Us
            </label>
            <textarea
              rows="4"
              required
              value={blessing}
              onChange={(e) => setBlessing(e.target.value)}
              placeholder="A few words of love and blessings for our new beginning"
              className="mt-1.5 w-full rounded-lg border border-gold/40 bg-champagne/40 px-4 py-2.5 font-serif text-base outline-none focus:border-wine"
            />
          </div>

          <button
            type="submit"
            className="mt-6 w-full rounded-lg bg-wine py-3 font-sans text-xs uppercase tracking-[0.22em] text-champagne transition hover:bg-wine/90"
          >
            Send Your Blessings
          </button>
          <p className="mt-3 font-serif text-xs italic text-espresso/60">
            Your message opens in WhatsApp, ready to send
          </p>
        </form>
      </section>

      {/* 8. Share Your Photos (Google Drive Album) */}
      <PhotoAlbum />

      {/* 9. Footer */}
      <footer className="border-t border-gold/30 px-5 py-16 text-center">
        <div className="font-script text-4xl text-gold">RA</div>
        <p className="mt-3 font-sans text-[10px] uppercase tracking-[0.28em] text-sage">
          And So, Our Forever Begins...
        </p>
        <p className="mt-2 font-script text-5xl text-wine">Riya &amp; Avsar</p>
        <p className="mt-2 font-sans text-xs tracking-[0.28em] text-espresso/75">
          26 JAN 2027
        </p>

        <div className="mx-auto my-6 h-1 w-1 rounded-full bg-gold" />

        <p className="font-serif text-sm italic text-espresso/75">
          With love and gratitude
        </p>
        <p className="mt-1 font-serif text-base uppercase tracking-[0.22em] text-wine">
          Parekh Family
        </p>
      </footer>
    </div>
  );
}