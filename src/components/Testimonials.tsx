import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import bridalImg from "@/assets/bridal-makeup.jpg";

const testimonials = [
  { name: "Priya Sharma", text: "Amazing salon experience with professional staff. My hair transformation was absolutely stunning!", rating: 5 },
  { name: "Ananya Reddy", text: "My bridal makeup was absolutely stunning. Everyone at the wedding couldn't stop complimenting me!", rating: 5 },
  { name: "Meera Patel", text: "The spa treatment was heavenly. The ambiance and service quality is unmatched in the city.", rating: 5 },
  { name: "Kavya Nair", text: "Best hair coloring I've ever had. The keratin treatment made my hair silky smooth for months.", rating: 5 },
  { name: "Riya Gupta", text: "Incredible facial treatments! My skin has never looked this radiant. Highly recommend their platinum package.", rating: 5 },
];

const Testimonials = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setCurrent((c) => (c + 1) % testimonials.length), 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative section-padding overflow-hidden">
      <div className="absolute inset-0">
        <img src={bridalImg} alt="Bridal makeup" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-elegant-black/60 to-elegant-black/50" />
      </div>

      <div ref={ref} className="relative z-10 container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-14"
        >
          <p className="text-rose-light tracking-[0.3em] uppercase text-sm mb-3 font-body">Testimonials</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-primary-foreground">
            What Our <span className="gradient-text">Clients Say</span>
          </h2>
        </motion.div>

        <div className="max-w-3xl mx-auto relative">
          <motion.div
            key={current}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            className="bg-elegant-black/40 backdrop-blur-sm rounded-2xl p-10 border border-primary-foreground/10 text-center shadow-sm"
          >
            <Quote className="h-10 w-10 text-rose/30 mx-auto mb-6" />
            <div className="flex justify-center gap-1 mb-6">
              {[...Array(testimonials[current].rating)].map((_, i) => (
                <Star key={i} className="h-5 w-5 text-gold fill-gold" />
              ))}
            </div>
            <p className="font-body text-lg text-primary-foreground/80 mb-6 italic leading-relaxed">
              "{testimonials[current].text}"
            </p>
            <p className="font-display text-lg font-semibold text-primary-foreground">{testimonials[current].name}</p>
          </motion.div>

          <div className="flex justify-center gap-4 mt-8 items-center">
            <button
              onClick={() => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length)}
              className="w-10 h-10 rounded-full border border-primary-foreground/20 flex items-center justify-center hover:bg-rose/20 transition-colors"
            >
              <ChevronLeft className="h-5 w-5 text-primary-foreground/70" />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`w-2.5 h-2.5 rounded-full transition-all ${
                    i === current ? "bg-rose w-6" : "bg-border"
                  }`}
                />
              ))}
            </div>
            <button
              onClick={() => setCurrent((c) => (c + 1) % testimonials.length)}
              className="w-10 h-10 rounded-full border border-border flex items-center justify-center hover:bg-rose/10 transition-colors"
            >
              <ChevronRight className="h-5 w-5 text-muted-foreground" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
