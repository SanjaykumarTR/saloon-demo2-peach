import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Award, ShieldCheck, Sparkles, Heart } from "lucide-react";
import salonImg from "@/assets/salon-interior.jpg";

const features = [
  { icon: Award, label: "10+ Years Experience" },
  { icon: ShieldCheck, label: "Certified Experts" },
  { icon: Sparkles, label: "Premium Products" },
  { icon: Heart, label: "Hygienic Environment" },
];

const About = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="relative section-padding overflow-hidden">
      <div className="absolute inset-0">
        <img src={salonImg} alt="Salon interior" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-elegant-black/60 to-elegant-black/50" />
      </div>

      <div ref={ref} className="relative z-10 container mx-auto">
        <div className="max-w-3xl">
          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            className="text-rose-light tracking-[0.3em] uppercase text-sm mb-4 font-body"
          >
            About Us
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="font-display text-4xl md:text-5xl font-bold text-primary-foreground mb-6"
          >
            Where Elegance Meets <span className="gradient-text">Beauty</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="text-primary-foreground/70 text-lg leading-relaxed mb-10 font-body"
          >
            Meza Beauty Studio & Academy provides world-class beauty services designed for modern individuals who value elegance and self-care. Our certified beauty experts use premium international products to deliver exceptional results every time.
          </motion.p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {features.map((f, i) => (
              <motion.div
                key={f.label}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.3 + i * 0.1 }}
                className="glass-card p-5 text-center hover-glow cursor-default"
              >
                <f.icon className="h-8 w-8 text-rose mx-auto mb-3" />
                <p className="text-primary-foreground text-sm font-body font-medium">{f.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
