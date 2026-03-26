import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { GraduationCap, Heart, Sparkles } from "lucide-react";
import hairImg from "@/assets/hair-styling.jpg";

const offers = [
  { icon: GraduationCap, title: "Student Offer", desc: "Show your student ID and get 20% OFF on all services", discount: "20% OFF" },
  { icon: Heart, title: "Bridal Offer", desc: "Complete bridal package with pre-bridal care included", discount: "25% OFF" },
  { icon: Sparkles, title: "Weekend Facial Offer", desc: "Luxurious facial combo every Saturday & Sunday", discount: "30% OFF" },
];

const Offers = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="relative section-padding overflow-hidden">
      <div className="absolute inset-0">
        <img src={hairImg} alt="Hair styling" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-elegant-black/60 to-elegant-black/50" />
      </div>

      <div ref={ref} className="relative z-10 container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-14"
        >
          <p className="text-rose-light tracking-[0.3em] uppercase text-sm mb-3 font-body">Deals</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-primary-foreground">
            Special <span className="gradient-text">Offers</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {offers.map((offer, i) => (
            <motion.div
              key={offer.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 + i * 0.1 }}
              className="bg-elegant-black/40 backdrop-blur-sm rounded-2xl p-8 border border-primary-foreground/10 hover-glow group cursor-default text-center"
            >
              <div className="w-16 h-16 rounded-full bg-rose/10 flex items-center justify-center mx-auto mb-5 group-hover:bg-rose/20 transition-colors">
                <offer.icon className="h-8 w-8 text-rose" />
              </div>
              <span className="inline-block bg-gradient-to-r from-rose to-peach text-primary-foreground text-xs font-bold px-4 py-1 rounded-full mb-4 font-body tracking-wider">
                {offer.discount}
              </span>
              <h3 className="font-display text-xl font-bold text-primary-foreground mb-2">{offer.title}</h3>
              <p className="font-body text-sm text-primary-foreground/70">{offer.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Offers;
