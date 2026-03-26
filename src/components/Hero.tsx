import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  AnimatePresence,
} from "framer-motion";
import { useRef, useState, useEffect, useCallback } from "react";
import { ChevronDown } from "lucide-react";
import heroImg from "@/assets/hero-salon.jpg";

/* ─── Scramble text hook ─── */
function useScramble(text: string, active: boolean) {
  const [display, setDisplay] = useState(text);
  useEffect(() => {
    if (!active) { setDisplay(text); return; }
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ•★✦@#%&";
    let iter = 0;
    const iv = setInterval(() => {
      setDisplay(
        text.split("").map((c, i) => {
          if (c === " ") return " ";
          if (c === "•") return i < iter ? "•" : chars[Math.floor(Math.random() * chars.length)];
          if (i < iter) return text[i];
          return chars[Math.floor(Math.random() * chars.length)];
        }).join("")
      );
      iter += 0.9;
      if (iter > text.length) clearInterval(iv);
    }, 28);
    return () => clearInterval(iv);
  }, [active, text]);
  return display;
}

/* ─── Magnetic button ─── */
const MagneticBtn = ({
  children,
  className,
  onClick,
}: {
  children: React.ReactNode;
  className: string;
  onClick?: () => void;
}) => {
  const ref = useRef<HTMLButtonElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 200, damping: 18 });
  const sy = useSpring(y, { stiffness: 200, damping: 18 });

  return (
    <motion.button
      ref={ref}
      style={{ x: sx, y: sy }}
      onMouseMove={(e) => {
        if (!ref.current) return;
        const r = ref.current.getBoundingClientRect();
        x.set((e.clientX - r.left - r.width / 2) * 0.38);
        y.set((e.clientY - r.top - r.height / 2) * 0.38);
      }}
      onMouseLeave={() => { x.set(0); y.set(0); }}
      whileTap={{ scale: 0.94 }}
      className={className}
      onClick={onClick}
    >
      {children}
    </motion.button>
  );
};

/* ─── 3D flip-in word ─── */
const Word3D = ({ word, delay }: { word: string; delay: number }) => (
  <motion.span
    className="inline-block"
    initial={{ opacity: 0, rotateY: -100, scale: 0.7 }}
    animate={{ opacity: 1, rotateY: 0, scale: 1 }}
    transition={{
      duration: 0.85,
      delay,
      ease: [0.175, 0.885, 0.32, 1.275],
    }}
    style={{ transformOrigin: "left center" }}
  >
    {word}
  </motion.span>
);

/* ─── Aurora orbs config ─── */
const ORBS = [
  { size: 680, x: "-8%",  y: "-8%",  color: "hsla(340,85%,55%,0.32)", dur: 9  },
  { size: 540, x: "62%",  y: "52%",  color: "hsla(280,75%,60%,0.26)", dur: 11 },
  { size: 430, x: "32%",  y: "68%",  color: "hsla(40, 90%,60%,0.22)", dur: 13 },
  { size: 380, x: "80%",  y: "4%",   color: "hsla(200,80%,55%,0.2)",  dur: 8  },
];

/* ─── Geometric shapes ─── */
const SHAPES = [
  { w: 58,  h: 58,  x: "3.5%", y: "22%", rot: 45,  ring: true,  color: "rgba(255,100,160,0.35)", dur: 9,  br: "4px" },
  { w: 82,  h: 82,  x: "88%",  y: "12%", rot: 0,   ring: true,  color: "rgba(199,125,255,0.28)", dur: 11, br: "50%" },
  { w: 38,  h: 38,  x: "14%",  y: "73%", rot: 20,  ring: false, color: "rgba(255,200,50,0.22)",  dur: 7,  br: "4px" },
  { w: 66,  h: 66,  x: "82%",  y: "66%", rot: -28, ring: true,  color: "rgba(77,180,255,0.22)",  dur: 13, br: "50%" },
  { w: 28,  h: 28,  x: "50%",  y: "7%",  rot: 45,  ring: false, color: "rgba(255,120,150,0.3)",  dur: 8,  br: "3px" },
  { w: 44,  h: 44,  x: "25%",  y: "40%", rot: -15, ring: true,  color: "rgba(255,200,80,0.2)",   dur: 10, br: "50%" },
];

/* ─── Cursor trail dot ─── */
const CursorGlow = ({ x, y }: { x: number; y: number }) => (
  <div
    className="pointer-events-none absolute z-50 rounded-full"
    style={{
      width: 52,
      height: 52,
      left: x - 26,
      top: y - 26,
      background:
        "radial-gradient(circle, hsla(340,90%,70%,0.55) 0%, transparent 70%)",
      filter: "blur(10px)",
      transition: "left 0.04s, top 0.04s",
    }}
  />
);

/* ============================================================ */

const Hero = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [subtitleHover, setSubtitleHover] = useState(false);
  const [titleGlitch, setTitleGlitch] = useState(false);
  const [cursor, setCursor] = useState({ x: 0, y: 0, visible: false });

  /* Mouse MotionValues */
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springCfg = { stiffness: 22, damping: 11 };

  const rotateX = useSpring(useTransform(mouseY, [-1, 1], [10, -10]), springCfg);
  const rotateY = useSpring(useTransform(mouseX, [-1, 1], [-10, 10]), springCfg);
  const bgX    = useSpring(useTransform(mouseX, [-1, 1], [-45, 45]), springCfg);
  const bgY    = useSpring(useTransform(mouseY, [-1, 1], [-45, 45]), springCfg);
  const midX   = useSpring(useTransform(mouseX, [-1, 1], [-20, 20]), springCfg);
  const midY   = useSpring(useTransform(mouseY, [-1, 1], [-20, 20]), springCfg);

  const subtitle = useScramble(
    "Hair  •  Skin  •  Bridal  •  Spa  •  Grooming",
    subtitleHover
  );

  const handleMouseMove = useCallback(
    (e: React.MouseEvent) => {
      if (!containerRef.current) return;
      const r = containerRef.current.getBoundingClientRect();
      mouseX.set((e.clientX - r.left) / r.width * 2 - 1);
      mouseY.set((e.clientY - r.top) / r.height * 2 - 1);
      setCursor({ x: e.clientX - r.left, y: e.clientY - r.top, visible: true });
    },
    [mouseX, mouseY]
  );

  const triggerGlitch = () => {
    setTitleGlitch(true);
    setTimeout(() => setTitleGlitch(false), 420);
  };

  return (
    <section
      ref={containerRef}
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ perspective: "1500px", cursor: "none" }}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => {
        mouseX.set(0);
        mouseY.set(0);
        setCursor((c) => ({ ...c, visible: false }));
      }}
    >
      {/* ── Custom cursor glow ── */}
      {cursor.visible && <CursorGlow x={cursor.x} y={cursor.y} />}

      {/* ── LAYER 1 — Deep parallax background ── */}
      <motion.div
        className="absolute inset-[-90px] pointer-events-none"
        style={{ x: bgX, y: bgY }}
      >
        <img
          src={heroImg}
          alt=""
          className="w-full h-full object-cover scale-110"
          style={{ filter: "brightness(0.82) saturate(1.05)" }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#2a2035]/35 via-[#302540]/25 to-[#2a2035]/40" />
      </motion.div>

      {/* ── LAYER 2 — Aurora orbs (mid-speed parallax) ── */}
      <motion.div
        className="absolute inset-0 overflow-hidden pointer-events-none"
        style={{ x: midX, y: midY }}
      >
        {ORBS.map((orb, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              width: orb.size,
              height: orb.size,
              left: orb.x,
              top: orb.y,
              background: `radial-gradient(circle, ${orb.color} 0%, transparent 68%)`,
              filter: "blur(65px)",
              mixBlendMode: "screen",
            }}
            animate={{
              scale:   [1, 1.45, 0.88, 1],
              opacity: [0.65, 1, 0.6, 0.65],
              x: [0, i % 2 === 0 ? 40 : -40, 0],
              y: [0, -25, 0],
            }}
            transition={{
              duration: orb.dur,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 1.4,
            }}
          />
        ))}
      </motion.div>

      {/* ── LAYER 3 — Perspective grid floor ── */}
      <div className="absolute bottom-0 left-0 right-0 h-56 overflow-hidden pointer-events-none z-[1]">
        <div className="perspective-grid absolute inset-0 opacity-45" />
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(to top, #2a2535 18%, transparent)" }}
        />
      </div>

      {/* ── LAYER 4 — Floating 3D shapes ── */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {SHAPES.map((s, i) => (
          <motion.div
            key={i}
            className="absolute"
            style={{
              width: s.w,
              height: s.h,
              left: s.x,
              top: s.y,
              background: s.ring ? "transparent" : s.color,
              border: s.ring ? `1.5px solid ${s.color}` : "none",
              borderRadius: s.br,
              rotate: s.rot,
            }}
            animate={{
              rotate:  [s.rot, s.rot + 180, s.rot + 360],
              y:       [0, -22, 0],
              opacity: [0.35, 0.9, 0.35],
              scale:   [1, 1.12, 1],
            }}
            transition={{
              duration: s.dur,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.65,
            }}
          />
        ))}
      </div>

      {/* ── LAYER 5 — Floating gold + rose particles ── */}
      {[...Array(16)].map((_, i) => (
        <motion.div
          key={`pt${i}`}
          className="absolute rounded-full pointer-events-none"
          style={{
            width: 2 + (i % 3),
            height: 2 + (i % 3),
            left: `${4 + i * 6}%`,
            top: `${18 + ((i * 41) % 62)}%`,
            background: [
              "radial-gradient(circle, #ffd700, transparent)",
              "radial-gradient(circle, #ff9ec4, transparent)",
              "radial-gradient(circle, #c4b5ff, transparent)",
              "radial-gradient(circle, #7ef4ff, transparent)",
            ][i % 4],
            filter: "blur(0.6px)",
          }}
          animate={{
            y:       [0, -(55 + i * 7), 0],
            x:       [0, Math.sin(i * 1.7) * 28, 0],
            opacity: [0, 1, 0],
            scale:   [0.4, 1.6, 0.4],
          }}
          transition={{
            duration: 3.5 + i * 0.4,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.22,
          }}
        />
      ))}

      {/* ════════════════════════════════
          MAIN CONTENT — 3D TILT SCENE
          ════════════════════════════════ */}
      <motion.div
        className="relative z-10 text-center px-4 max-w-5xl mx-auto"
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
      >
        {/* Hidden tagline slides up from below */}
        <div className="overflow-hidden mb-5">
          <motion.p
            initial={{ y: "130%" }}
            animate={{ y: "0%" }}
            transition={{ duration: 1.1, delay: 0.25, ease: [0.215, 0.61, 0.355, 1] }}
            className="font-body tracking-[0.42em] uppercase text-[11px]"
            style={{ color: "hsla(40, 85%, 70%, 0.85)" }}
          >
            ✦ &nbsp;EST. 2018 &nbsp;·&nbsp; PREMIUM LUXURY STUDIO &nbsp;✦
          </motion.p>
        </div>

        {/* ── 3D TITLE with glitch ── */}
        <div
          className="relative mb-5 select-none"
          onMouseEnter={triggerGlitch}
        >
          <h1
            className="font-display text-5xl md:text-7xl lg:text-8xl font-bold leading-tight text-holo text-3d"
            style={{ transformStyle: "preserve-3d" }}
          >
            <Word3D word="Luxury&nbsp;" delay={0.45} />
            <Word3D word="Beauty&nbsp;" delay={0.65} />
            <Word3D word="Care"         delay={0.85} />
          </h1>

          {/* Glitch overlay layers — appear on title hover */}
          {titleGlitch && (
            <>
              <div
                className="absolute inset-0 font-display text-5xl md:text-7xl lg:text-8xl font-bold leading-tight pointer-events-none text-glitch-1"
              >
                Luxury Beauty Care
              </div>
              <div
                className="absolute inset-0 font-display text-5xl md:text-7xl lg:text-8xl font-bold leading-tight pointer-events-none text-glitch-2"
                style={{ top: 4 }}
              >
                Luxury Beauty Care
              </div>
            </>
          )}
        </div>

        {/* Animated ornamental divider */}
        <div className="flex items-center justify-center gap-3 mb-5">
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.1, delay: 1.0 }}
            className="h-px flex-1 max-w-28"
            style={{ background: "linear-gradient(to right, transparent, hsla(340,80%,70%,0.7))" }}
          />
          <motion.span
            initial={{ opacity: 0, scale: 0, rotate: -180 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.65, delay: 1.15 }}
            className="text-base"
            style={{ color: "hsla(40, 90%, 68%, 0.9)" }}
          >
            ◆
          </motion.span>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.1, delay: 1.0 }}
            className="h-px flex-1 max-w-28"
            style={{ background: "linear-gradient(to left, transparent, hsla(340,80%,70%,0.7))" }}
          />
        </div>

        {/* Scramble subtitle — hover to scramble */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.3 }}
          className="font-body text-base md:text-lg tracking-[0.22em] mb-6 cursor-pointer"
          style={{
            color: "hsla(0,0%,100%,0.55)",
            fontVariantNumeric: "tabular-nums",
          }}
          onMouseEnter={() => setSubtitleHover(true)}
          onMouseLeave={() => setSubtitleHover(false)}
        >
          {subtitle}
        </motion.p>

        {/* Extended description paragraph */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 1.45 }}
          className="font-body text-sm md:text-base tracking-wide mb-8 max-w-2xl mx-auto leading-relaxed"
          style={{ color: "hsla(0,0%,100%,0.45)" }}
        >
          Experience the pinnacle of beauty and relaxation at Meza Beauty Parlour. 
          Our expert stylists and therapists are dedicated to enhancing your natural beauty 
          with personalized treatments tailored just for you. From luxurious spa experiences 
          to stunning bridal makeovers, we transform your vision into reality.
        </motion.p>

        {/* Feature highlights with icons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 1.55 }}
          className="flex flex-wrap justify-center gap-6 mb-10"
        >
          <div className="flex items-center gap-2">
            <span className="text-lg" style={{ color: "hsla(40, 90%, 68%, 0.9)" }}>✦</span>
            <span className="font-body text-xs tracking-[0.15em] uppercase" style={{ color: "hsla(0,0%,100%,0.5)" }}>Premium Products</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-lg" style={{ color: "hsla(40, 90%, 68%, 0.9)" }}>✦</span>
            <span className="font-body text-xs tracking-[0.15em] uppercase" style={{ color: "hsla(0,0%,100%,0.5)" }}>Expert Stylists</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-lg" style={{ color: "hsla(40, 90%, 68%, 0.9)" }}>✦</span>
            <span className="font-body text-xs tracking-[0.15em] uppercase" style={{ color: "hsla(0,0%,100%,0.5)" }}>Luxury Ambiance</span>
          </div>
        </motion.div>

        {/* Operating hours */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.65 }}
          className="mb-10"
        >
          <p className="font-body text-[10px] tracking-[0.35em] uppercase mb-1" style={{ color: "hsla(0,0%,100%,0.3)" }}>
            Open Daily
          </p>
          <p className="font-body text-sm tracking-[0.2em]" style={{ color: "hsla(0,0%,100%,0.55)" }}>
            9:00 AM — 8:00 PM
          </p>
        </motion.div>

        {/* Magnetic CTA buttons with light-sweep shine */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 1.5 }}
          className="flex flex-col sm:flex-row gap-5 justify-center"
        >
          <div className="relative light-sweep overflow-hidden rounded-full">
            <MagneticBtn
              className="btn-luxury text-base relative overflow-hidden"
              onClick={() =>
                document.getElementById("booking")?.scrollIntoView({ behavior: "smooth" })
              }
            >
              Book Appointment
            </MagneticBtn>
          </div>

          <div className="relative light-sweep overflow-hidden rounded-full">
            <MagneticBtn
              className="btn-luxury-outline text-base relative overflow-hidden"
              onClick={() =>
                document.getElementById("services")?.scrollIntoView({ behavior: "smooth" })
              }
            >
              Explore Services
            </MagneticBtn>
          </div>
        </motion.div>

        {/* Second hidden line — slides up after buttons */}
        <div className="overflow-hidden mt-7">
          <motion.p
            initial={{ y: "120%", opacity: 0 }}
            animate={{ y: "0%", opacity: 1 }}
            transition={{ duration: 0.85, delay: 1.85 }}
            className="font-body text-[10px] tracking-[0.55em] uppercase"
            style={{ color: "hsla(0,0%,100%,0.25)" }}
          >
            Where Beauty Meets Artistry
          </motion.p>
        </div>
      </motion.div>

      {/* ── Scroll indicator ── */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.3 }}
      >
        <motion.span
          className="font-body text-[9px] tracking-[0.45em] uppercase"
          style={{ color: "hsla(0,0%,100%,0.28)" }}
        >
          Scroll
        </motion.span>
        <motion.div
          animate={{ y: [0, 9, 0] }}
          transition={{ duration: 1.6, repeat: Infinity }}
        >
          <ChevronDown className="h-5 w-5" style={{ color: "hsla(0,0%,100%,0.28)" }} />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
