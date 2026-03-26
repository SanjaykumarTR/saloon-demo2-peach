import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import salonImg from "@/assets/salon-interior.jpg";

const details = [
  { icon: MapPin, label: "Address", value: "42 Rose Garden Avenue, Jubilee Hills, Hyderabad - 500033" },
  { icon: Phone, label: "Phone", value: "+91 98765 43210" },
  { icon: Mail, label: "Email", value: "contact@auraluxe.com" },
  { icon: Clock, label: "Hours", value: "Mon - Sun: 10:00 AM - 9:00 PM" },
];

const Contact = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="contact" className="relative section-padding overflow-hidden">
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
          <p className="text-rose-light tracking-[0.3em] uppercase text-sm mb-3 font-body">Get In Touch</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-primary-foreground">
            Contact <span className="gradient-text">Us</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="space-y-6"
          >
            {details.map((d) => (
              <div key={d.label} className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-rose/10 flex items-center justify-center flex-shrink-0">
                  <d.icon className="h-5 w-5 text-rose" />
                </div>
                <div>
                  <p className="font-body text-sm text-primary-foreground/60 mb-1">{d.label}</p>
                  <p className="font-body text-primary-foreground font-medium">{d.value}</p>
                </div>
              </div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="rounded-xl overflow-hidden border border-primary-foreground/20 h-[300px] lg:h-auto"
          >
            <iframe
              title="Salon Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.330439098498!2d78.40854937586816!3d17.43248510107822!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb90c0c0c0c0c1%3A0x0!2zMTfCsDI1JzU3LjAiTiA3OMKwMjQnMzcuMiJF!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: 300 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
