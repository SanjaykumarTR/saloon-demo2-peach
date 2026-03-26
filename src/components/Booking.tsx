import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { CalendarDays, Send } from "lucide-react";
import heroImg from "@/assets/hero-salon.jpg";

const serviceOptions = [
  "Hair Cut", "Hair Spa", "Hair Coloring", "Keratin Treatment",
  "Facial", "Hydra Facial", "Bridal Makeup", "Pre-Bridal Package",
  "Manicure", "Pedicure", "Waxing", "Nail Art",
];

const Booking = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section id="booking" className="relative section-padding overflow-hidden">
      <div className="absolute inset-0">
        <img src={heroImg} alt="Book appointment" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-elegant-black/60 to-elegant-black/50" />
      </div>

      <div ref={ref} className="relative z-10 container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-14"
        >
          <p className="text-rose-light tracking-[0.3em] uppercase text-sm mb-3 font-body">Reservations</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-primary-foreground">
            Book Your <span className="gradient-text">Appointment</span>
          </h2>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
          onSubmit={handleSubmit}
          className="glass-card p-8 md:p-10 max-w-3xl mx-auto"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {[
              { name: "name", label: "Full Name", type: "text", placeholder: "Your name" },
              { name: "phone", label: "Phone", type: "tel", placeholder: "+91 98765 43210" },
              { name: "email", label: "Email", type: "email", placeholder: "you@example.com" },
              { name: "date", label: "Date", type: "date", placeholder: "" },
              { name: "time", label: "Time", type: "time", placeholder: "" },
            ].map((field) => (
              <div key={field.name}>
                <label className="text-primary-foreground/80 text-sm font-body font-medium mb-1.5 block">{field.label}</label>
                <input
                  type={field.type}
                  placeholder={field.placeholder}
                  required
                  className="w-full bg-primary-foreground/10 border border-primary-foreground/20 rounded-lg px-4 py-3 text-primary-foreground font-body text-sm placeholder:text-primary-foreground/40 focus:outline-none focus:border-rose transition-colors"
                />
              </div>
            ))}
            <div>
              <label className="text-primary-foreground/80 text-sm font-body font-medium mb-1.5 block">Service</label>
              <select
                required
                className="w-full bg-primary-foreground/10 border border-primary-foreground/20 rounded-lg px-4 py-3 text-primary-foreground font-body text-sm focus:outline-none focus:border-rose transition-colors"
              >
                <option value="" className="text-foreground">Select a service</option>
                {serviceOptions.map((s) => (
                  <option key={s} value={s} className="text-foreground">{s}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="mt-5">
            <label className="text-primary-foreground/80 text-sm font-body font-medium mb-1.5 block">Message (optional)</label>
            <textarea
              rows={3}
              placeholder="Any special requests..."
              className="w-full bg-primary-foreground/10 border border-primary-foreground/20 rounded-lg px-4 py-3 text-primary-foreground font-body text-sm placeholder:text-primary-foreground/40 focus:outline-none focus:border-rose transition-colors resize-none"
            />
          </div>

          <button type="submit" className="btn-luxury mt-6 flex items-center gap-2 mx-auto">
            {submitted ? (
              <>
                <CalendarDays className="h-5 w-5" />
                Appointment Booked!
              </>
            ) : (
              <>
                <Send className="h-5 w-5" />
                Book Appointment
              </>
            )}
          </button>
        </motion.form>
      </div>
    </section>
  );
};

export default Booking;
