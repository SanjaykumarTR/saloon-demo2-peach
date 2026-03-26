import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import bridalImg from "@/assets/bridal-makeup.jpg";
import hairImg from "@/assets/hair-styling.jpg";
import salonImg from "@/assets/salon-interior.jpg";
import spaImg from "@/assets/spa-treatment.jpg";
import nailImg from "@/assets/nail-art.jpg";
import skinImg from "@/assets/skincare.jpg";

const images = [
  { src: bridalImg, alt: "Bridal Makeup", span: "col-span-2 row-span-2" },
  { src: hairImg, alt: "Hair Styling", span: "" },
  { src: spaImg, alt: "Spa Therapy", span: "" },
  { src: salonImg, alt: "Salon Interior", span: "col-span-2" },
  { src: nailImg, alt: "Nail Art", span: "" },
  { src: skinImg, alt: "Skincare Treatment", span: "" },
];

const Gallery = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="gallery" className="relative section-padding overflow-hidden">
      <div className="absolute inset-0">
        <img src={salonImg} alt="Salon interior" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-elegant-black/60 to-elegant-black/50" />
      </div>

      <div ref={ref} className="relative z-10 container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-14"
        >
          <p className="text-rose-light tracking-[0.3em] uppercase text-sm mb-3 font-body">Portfolio</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-primary-foreground">
            Our <span className="gradient-text">Gallery</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-6xl mx-auto">
          {images.map((img, i) => (
            <motion.div
              key={img.alt}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: i * 0.1 }}
              className={`${img.span} relative overflow-hidden rounded-xl group cursor-pointer`}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover aspect-square transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-elegant-black/0 group-hover:bg-elegant-black/40 transition-all duration-300 flex items-end">
                <p className="text-primary-foreground font-body text-sm font-medium p-4 opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                  {img.alt}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
