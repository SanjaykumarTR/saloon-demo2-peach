import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Scissors, Droplets, Heart, Hand } from "lucide-react";
import spaImg from "@/assets/spa-treatment.jpg";

const categories = [
  {
    name: "Hair Care",
    icon: Scissors,
    services: [
      { title: "Hair Cut", desc: "Precision cuts tailored to your face shape" },
      { title: "Hair Styling", desc: "Elegant styles for every occasion" },
      { title: "Hair Spa", desc: "Deep conditioning & rejuvenation" },
      { title: "Hair Coloring", desc: "Premium color with lasting shine" },
      { title: "Keratin Treatment", desc: "Smooth, frizz-free hair" },
    ],
  },
  {
    name: "Skin Care",
    icon: Droplets,
    services: [
      { title: "Facial", desc: "Customized facial treatments" },
      { title: "Hydra Facial", desc: "Deep hydration & glow" },
      { title: "Skin Brightening", desc: "Even-toned radiant skin" },
      { title: "Clean Up", desc: "Deep cleansing & exfoliation" },
    ],
  },
  {
    name: "Bridal Makeup",
    icon: Heart,
    services: [
      { title: "Bridal Makeup", desc: "Flawless bridal beauty" },
      { title: "Pre-Bridal Package", desc: "Complete pre-wedding care" },
      { title: "Engagement Makeup", desc: "Stunning engagement look" },
    ],
  },
  {
    name: "Grooming",
    icon: Hand,
    services: [
      { title: "Manicure", desc: "Luxurious nail care" },
      { title: "Pedicure", desc: "Spa pedicure experience" },
      { title: "Waxing", desc: "Gentle & effective hair removal" },
      { title: "Threading", desc: "Precision facial threading" },
      { title: "Nail Art", desc: "Creative nail designs" },
    ],
  },
];

const Services = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [activeTab, setActiveTab] = useState(0);

  return (
    <section id="services" className="relative section-padding overflow-hidden">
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
          <p className="text-rose-light tracking-[0.3em] uppercase text-sm mb-3 font-body">What We Offer</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-primary-foreground">
            Our <span className="gradient-text">Services</span>
          </h2>
        </motion.div>

        {/* Category tabs */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((cat, i) => (
            <button
              key={cat.name}
              onClick={() => setActiveTab(i)}
              className={`flex items-center gap-2 px-6 py-3 rounded-full font-body text-sm font-medium transition-all duration-300 ${
                activeTab === i
                  ? "btn-luxury"
                  : "bg-primary-foreground/10 border border-primary-foreground/20 text-primary-foreground hover:border-rose/30"
              }`}
            >
              <cat.icon className="h-4 w-4" />
              {cat.name}
            </button>
          ))}
        </motion.div>

        {/* Service cards */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto"
        >
          {categories[activeTab].services.map((service, i) => {
            const Icon = categories[activeTab].icon;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                className="group bg-elegant-black/40 backdrop-blur-sm rounded-xl p-6 border border-primary-foreground/10 hover-glow cursor-default"
              >
                <div className="w-12 h-12 rounded-lg bg-rose/10 flex items-center justify-center mb-4 group-hover:bg-rose/20 transition-colors">
                  <Icon className="h-6 w-6 text-rose" />
                </div>
                <h3 className="font-display text-lg font-semibold text-primary-foreground mb-2">{service.title}</h3>
                <p className="font-body text-sm text-primary-foreground/70">{service.desc}</p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
