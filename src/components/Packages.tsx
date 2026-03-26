import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Crown, Star, Gem, Check } from "lucide-react";
import spaImg from "@/assets/spa-treatment.jpg";

const packages = [
  {
    name: "Gold Package",
    icon: Star,
    price: "₹2,999",
    features: ["Hair Spa", "Facial", "Pedicure", "Head Massage"],
    popular: false,
  },
  {
    name: "Platinum Package",
    icon: Crown,
    price: "₹4,999",
    features: ["Hair Treatment", "Skin Care", "Spa", "Manicure & Pedicure", "Hair Wash & Style"],
    popular: true,
  },
  {
    name: "Bridal Package",
    icon: Gem,
    price: "₹9,999",
    features: ["Full Bridal Makeup", "Hair Styling", "Pre-Bridal Facial", "Mehendi", "Draping"],
    popular: false,
  },
];

const Packages = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="packages" className="relative section-padding overflow-hidden">
      <div className="absolute inset-0">
        <img src={spaImg} alt="Spa treatment" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-elegant-black/60 to-elegant-black/50" />
      </div>

      <div ref={ref} className="relative z-10 container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-14"
        >
          <p className="text-rose-light tracking-[0.3em] uppercase text-sm mb-3 font-body">Pricing</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-primary-foreground">
            Beauty <span className="gradient-text">Packages</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {packages.map((pkg, i) => (
            <motion.div
              key={pkg.name}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 + i * 0.15 }}
              className={`relative rounded-2xl p-8 border transition-all duration-300 hover-glow ${
                pkg.popular
                  ? "border-rose bg-gradient-to-b from-rose/10 to-rose/5 shadow-lg"
                  : "border-primary-foreground/20 bg-elegant-black/40 backdrop-blur-sm"
              }`}
            >
              {pkg.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-rose to-peach text-primary-foreground text-xs font-body font-bold px-4 py-1 rounded-full tracking-wider uppercase">
                  Most Popular
                </div>
              )}

              <div className="text-center mb-6">
                <pkg.icon className={`h-10 w-10 mx-auto mb-4 ${pkg.popular ? "text-rose" : "text-gold"}`} />
                <h3 className="font-display text-xl font-bold text-primary-foreground">{pkg.name}</h3>
                <p className="font-display text-4xl font-bold gradient-text mt-2">{pkg.price}</p>
              </div>

              <ul className="space-y-3 mb-8">
                {pkg.features.map((f) => (
                  <li key={f} className="flex items-center gap-3 text-primary-foreground/70 font-body text-sm">
                    <Check className="h-4 w-4 text-rose flex-shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>

              <button
                onClick={() => document.getElementById("booking")?.scrollIntoView({ behavior: "smooth" })}
                className={`w-full py-3 rounded-full font-body font-semibold text-sm tracking-wider transition-all ${
                  pkg.popular ? "btn-luxury" : "border-2 border-rose/30 text-rose hover:bg-rose/10"
                }`}
              >
                Book Now
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Packages;
