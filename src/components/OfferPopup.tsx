import { useEffect, useState, useMemo } from "react";
import { motion, AnimatePresence, animate } from "framer-motion";
import { X, Sparkles } from "lucide-react";
import spaImg from "@/assets/spa-treatment.jpg";

/* ─── Confetti piece ─── */
const ConfettiPiece = ({
  x,
  delay,
  duration,
  color,
  size,
  shape,
}: {
  x: number;
  delay: number;
  duration: number;
  color: string;
  size: number;
  shape: "circle" | "square" | "diamond";
}) => (
  <motion.div
    className="absolute pointer-events-none"
    style={{
      width: size,
      height: size,
      left: `${x}%`,
      top: -12,
      background: color,
      borderRadius: shape === "circle" ? "50%" : "2px",
      rotate: shape === "diamond" ? 45 : 0,
    }}
    initial={{ y: -20, opacity: 1, rotate: shape === "diamond" ? 45 : 0 }}
    animate={{
      y: 380,
      opacity: [1, 1, 0],
      rotate: shape === "diamond" ? [45, 45 + 360] : [0, 270 * (Math.random() > 0.5 ? 1 : -1)],
      x: [(Math.random() - 0.5) * 30, (Math.random() - 0.5) * 80],
    }}
    transition={{ duration, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
  />
);

/* ─── Count-up number ─── */
const Counter = ({ to }: { to: number }) => {
  const [count, setCount] = useState(0);
  useEffect(() => {
    const ctrl = animate(0, to, {
      duration: 1.9,
      delay: 0.7,
      ease: [0.25, 0.46, 0.45, 0.94],
      onUpdate: (v) => setCount(Math.round(v)),
    });
    return ctrl.stop;
  }, [to]);
  return <>{count}</>;
};

/* ─── Horizontal holographic scan lines ─── */
const ScanLines = () => (
  <div
    className="absolute inset-0 pointer-events-none rounded-2xl overflow-hidden"
    style={{ mixBlendMode: "overlay" }}
  >
    {[...Array(9)].map((_, i) => (
      <motion.div
        key={i}
        className="absolute w-full"
        style={{
          height: 1,
          top: `${9 + i * 10}%`,
          background: `linear-gradient(90deg, transparent 0%, ${
            [
              "rgba(255,180,50,0.5)",
              "rgba(255,120,180,0.4)",
              "rgba(160,130,255,0.45)",
              "rgba(100,210,255,0.4)",
            ][i % 4]
          } 50%, transparent 100%)`,
        }}
        animate={{ x: ["-120%", "220%"] }}
        transition={{
          duration: 3.5 + i * 0.55,
          repeat: Infinity,
          ease: "linear",
          delay: i * 0.42,
        }}
      />
    ))}
  </div>
);

/* ─── 3D rotating badge ring ─── */
const RotatingRing = () => (
  <motion.div
    className="absolute inset-[-6px] rounded-full pointer-events-none"
    style={{
      background:
        "conic-gradient(from 0deg, transparent 20%, hsl(40,95%,65%) 35%, hsl(340,85%,68%) 50%, hsl(280,75%,72%) 65%, transparent 80%)",
      filter: "blur(2px)",
      opacity: 0.8,
    }}
    animate={{ rotate: 360 }}
    transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
  />
);

/* ══════════════════════════════════════════ */

const OfferPopup = () => {
  const [show, setShow] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);

  const confetti = useMemo(
    () =>
      Array.from({ length: 28 }, (_, i) => ({
        id: i,
        x: 3 + (i / 28) * 94,
        delay: Math.random() * 1.4,
        duration: 1.6 + Math.random() * 1.6,
        color: [
          "#ffd700",
          "#ff69b4",
          "#c77dff",
          "#7ec8e3",
          "#ff9999",
          "#aeffc8",
          "#ffb347",
        ][i % 7],
        size: 5 + Math.random() * 7,
        shape: (["circle", "square", "diamond"] as const)[i % 3],
      })),
    []
  );

  useEffect(() => {
    const t = setTimeout(() => {
      setShow(true);
      setTimeout(() => setShowConfetti(true), 250);
    }, 2600);
    return () => clearTimeout(t);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.35 } }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          onClick={() => setShow(false)}
        >
          {/* ── Blurred dark backdrop ── */}
          <motion.div
            className="absolute inset-0"
            initial={{ backdropFilter: "blur(0px)", background: "rgba(6,3,20,0)" }}
            animate={{
              backdropFilter: "blur(14px)",
              background: "rgba(6,3,20,0.78)",
            }}
            transition={{ duration: 0.5 }}
          />

          {/* ── Popup wrapper — 3D Y-flip entrance ── */}
          <motion.div
            className="relative w-full max-w-md"
            initial={{ rotateY: -175, opacity: 0, scale: 0.85 }}
            animate={{ rotateY: 0,    opacity: 1, scale: 1   }}
            exit={{    rotateY: 175,  opacity: 0, scale: 0.85 }}
            transition={{
              type: "spring",
              stiffness: 75,
              damping: 17,
              delay: 0.08,
            }}
            style={{ perspective: "1400px" }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Spinning conic-gradient border */}
            <div
              className="absolute inset-[-2px] rounded-[22px] spinning-border pointer-events-none"
              style={{ zIndex: 0 }}
            />

            {/* ── Card shell ── */}
            <div
              className="relative rounded-2xl overflow-hidden neon-glow"
              style={{ zIndex: 1 }}
            >
              {/* Background image */}
              <div className="absolute inset-0">
                <img
                  src={spaImg}
                  alt=""
                  className="w-full h-full object-cover"
                  style={{ filter: "brightness(0.28) saturate(1.3)" }}
                />
                {/* Iridescent shimmer layer */}
                <div className="absolute inset-0 shimmer-iridescent" />
                {/* Gradient overlay */}
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(160deg, rgba(13,7,32,0.65) 0%, rgba(13,7,32,0.45) 50%, rgba(13,7,32,0.85) 100%)",
                  }}
                />
              </div>

              {/* Holographic scan lines */}
              <ScanLines />

              {/* Confetti burst */}
              {showConfetti && (
                <div className="absolute inset-0 overflow-hidden pointer-events-none z-10">
                  {confetti.map((c) => (
                    <ConfettiPiece key={c.id} {...c} />
                  ))}
                </div>
              )}

              {/* Close button */}
              <button
                onClick={() => setShow(false)}
                className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full flex items-center justify-center transition-all"
                style={{
                  background: "rgba(255,255,255,0.07)",
                  border: "1px solid rgba(255,255,255,0.14)",
                }}
              >
                <motion.div whileHover={{ rotate: 90 }} transition={{ duration: 0.2 }}>
                  <X className="h-4 w-4" style={{ color: "rgba(255,255,255,0.6)" }} />
                </motion.div>
              </button>

              {/* ── Content ── */}
              <div className="relative z-10 p-8 text-center">

                {/* 3D spinning sparkle badge */}
                <div className="relative w-24 h-24 mx-auto mb-5">
                  <RotatingRing />
                  <motion.div
                    className="w-full h-full rounded-full flex items-center justify-center relative"
                    style={{
                      background:
                        "radial-gradient(circle, hsla(340,80%,50%,0.35), hsla(280,70%,45%,0.2))",
                      border: "1px solid hsla(340,80%,70%,0.35)",
                      boxShadow:
                        "0 0 35px hsla(340,80%,60%,0.35), inset 0 0 22px hsla(340,80%,60%,0.12)",
                    }}
                    animate={{ rotateY: [0, 360] }}
                    transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
                  >
                    <Sparkles
                      className="h-10 w-10"
                      style={{ color: "hsl(40,95%,68%)" }}
                    />
                  </motion.div>
                </div>

                {/* Hidden reveal — exclusive deal slides up */}
                <div className="overflow-hidden mb-1">
                  <motion.p
                    initial={{ y: "110%" }}
                    animate={{ y: "0%" }}
                    transition={{ duration: 0.72, delay: 0.65 }}
                    className="font-body text-[11px] tracking-[0.42em] uppercase"
                    style={{ color: "hsla(40, 85%, 68%, 0.85)" }}
                  >
                    ✦ &nbsp;Exclusive Deal&nbsp; ✦
                  </motion.p>
                </div>

                <motion.h3
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.85 }}
                  className="font-display text-2xl font-bold text-white mb-5"
                  style={{
                    textShadow: "0 0 30px hsla(340,80%,60%,0.45)",
                  }}
                >
                  Weekend Special Offer
                </motion.h3>

                {/* 3D counter — discount number */}
                <motion.div
                  className="mb-4 relative inline-block"
                  initial={{ scale: 0, rotateX: -90, opacity: 0 }}
                  animate={{ scale: 1, rotateX: 0, opacity: 1 }}
                  transition={{
                    type: "spring",
                    stiffness: 110,
                    damping: 14,
                    delay: 0.5,
                  }}
                  style={{ transformStyle: "preserve-3d", perspective: "600px" }}
                >
                  <div
                    className="font-display font-black leading-none"
                    style={{
                      fontSize: "5.5rem",
                      background:
                        "linear-gradient(135deg, hsl(40,95%,65%) 0%, hsl(340,85%,72%) 45%, hsl(280,75%,78%) 100%)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                      filter:
                        "drop-shadow(0 0 18px hsla(340,85%,62%,0.55)) drop-shadow(3px 3px 0 rgba(120,0,40,0.4))",
                    }}
                  >
                    <Counter to={30} />%
                  </div>
                  <div
                    className="font-body text-lg font-semibold tracking-[0.35em] uppercase mt-1"
                    style={{ color: "rgba(255,255,255,0.7)" }}
                  >
                    OFF
                  </div>
                </motion.div>

                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.1 }}
                  className="font-body mb-1"
                  style={{ color: "rgba(255,255,255,0.68)" }}
                >
                  Hair Spa + Facial Combo
                </motion.p>
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.2 }}
                  className="font-body text-xs tracking-widest uppercase mb-8"
                  style={{ color: "rgba(255,255,255,0.35)" }}
                >
                  Limited Time · This Weekend Only
                </motion.p>

                {/* CTA buttons */}
                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.35 }}
                  className="flex flex-col sm:flex-row gap-3 justify-center"
                >
                  <button
                    className="btn-luxury text-sm flex items-center gap-2 justify-center relative overflow-hidden light-sweep"
                    onClick={() => {
                      setShow(false);
                      setTimeout(
                        () => document.getElementById("booking")?.scrollIntoView({ behavior: "smooth" }),
                        300
                      );
                    }}
                  >
                    <Sparkles className="h-4 w-4 relative z-10" />
                    <span className="relative z-10">Claim Offer</span>
                  </button>

                  <button
                    onClick={() => {
                      setShow(false);
                      setTimeout(
                        () => document.getElementById("booking")?.scrollIntoView({ behavior: "smooth" }),
                        300
                      );
                    }}
                    className="btn-luxury-outline text-sm light-sweep"
                  >
                    Book Appointment
                  </button>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default OfferPopup;
