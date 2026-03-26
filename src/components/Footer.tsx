import { Sparkles, Instagram, Facebook, MessageCircle, Send } from "lucide-react";
import { useState } from "react";

const Footer = () => {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    setSubscribed(true);
    setEmail("");
    setTimeout(() => setSubscribed(false), 3000);
  };

  return (
    <footer className="bg-elegant-black text-primary-foreground">
      <div className="container mx-auto section-padding pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="h-6 w-6 text-rose" />
              <span className="font-display text-2xl font-bold">Meza Beauty Studio</span>
            </div>
            <p className="font-body text-sm text-primary-foreground/60 leading-relaxed">
              Premium luxury beauty studio and academy providing world-class services for the modern individual.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {["Home", "About", "Services", "Gallery", "Contact"].map((link) => (
                <li key={link}>
                  <button
                    onClick={() => document.getElementById(link.toLowerCase())?.scrollIntoView({ behavior: "smooth" })}
                    className="font-body text-sm text-primary-foreground/60 hover:text-rose transition-colors"
                  >
                    {link}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-display text-lg font-semibold mb-4">Services</h4>
            <ul className="space-y-2">
              {["Hair Care", "Skin Care", "Bridal Makeup", "Grooming", "Spa Treatment"].map((s) => (
                <li key={s} className="font-body text-sm text-primary-foreground/60">{s}</li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-display text-lg font-semibold mb-4">Newsletter</h4>
            <p className="font-body text-sm text-primary-foreground/60 mb-4">Get beauty tips & exclusive offers.</p>
            <form onSubmit={handleSubscribe} className="flex gap-2">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email"
                required
                className="flex-1 bg-primary-foreground/10 border border-primary-foreground/20 rounded-lg px-4 py-2.5 text-primary-foreground font-body text-sm placeholder:text-primary-foreground/40 focus:outline-none focus:border-rose"
              />
              <button type="submit" className="w-10 h-10 rounded-lg bg-rose flex items-center justify-center hover:bg-rose/80 transition-colors flex-shrink-0">
                <Send className="h-4 w-4" />
              </button>
            </form>
            {subscribed && <p className="text-rose text-xs mt-2 font-body">Subscribed successfully!</p>}

            <div className="flex gap-3 mt-6">
              {[Instagram, Facebook, MessageCircle].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-10 h-10 rounded-full border border-primary-foreground/20 flex items-center justify-center hover:bg-rose/20 hover:border-rose transition-all"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/10 pt-6 text-center">
          <p className="font-body text-sm text-primary-foreground/40">
            © 2026 Meza Beauty Studio & Academy. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
