import { motion } from "motion/react";
import { Instagram, Twitter, Linkedin, Github, Mail, MapPin, Phone } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-24 border-t border-white/5 relative overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[60vw] h-[40vh] bg-brand-accent/10 rounded-full blur-[120px] -z-10" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24">
          {/* Brand Info */}
          <div className="col-span-1 lg:col-span-1">
            <a href="#" className="flex items-center gap-4 mb-8 group">
              <img 
                src="https://i.ibb.co/Q771HM33/logo.png" 
                alt="Brandora Logo" 
                className="h-16 w-auto object-contain transition-transform group-hover:scale-110"
                referrerPolicy="no-referrer"
                onError={(e) => {
                  e.currentTarget.src = "https://picsum.photos/seed/brandora-new/200/200";
                }}
              />
              <span className="text-3xl font-display font-bold tracking-tighter text-white group-hover:text-brand-accent transition-colors">
                BRANDORA
              </span>
            </a>
            <p className="text-white/40 mb-8 leading-relaxed max-w-xs">
              Built for ambitious brands. We combine strategy, creativity, and performance marketing to help businesses scale revenue.
            </p>
            <div className="flex gap-4">
              {[Instagram, Twitter, Linkedin, Github].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-brand-accent hover:text-white transition-all duration-300"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-8">Quick Links</h4>
            <ul className="space-y-4">
              {["About Us", "Our Services", "Case Studies", "Our Process", "Careers"].map((link) => (
                <li key={link}>
                  <a href="#" className="text-white/40 hover:text-brand-accent transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-bold mb-8">Services</h4>
            <ul className="space-y-4">
              {["Social Media", "Performance Ads", "Brand Strategy", "SEO Growth", "Content Marketing"].map((link) => (
                <li key={link}>
                  <a href="#" className="text-white/40 hover:text-brand-accent transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-bold mb-8">Contact</h4>
            <ul className="space-y-6">
              <li className="flex items-start gap-4">
                <Mail className="text-brand-accent mt-1" size={20} />
                <div>
                  <div className="text-xs text-white/40 uppercase font-bold tracking-widest mb-1">Email Us</div>
                  <a href="mailto:hello@brandora.com" className="hover:text-brand-accent transition-colors">
                    hello@brandora.com
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <MapPin className="text-brand-accent mt-1" size={20} />
                <div>
                  <div className="text-xs text-white/40 uppercase font-bold tracking-widest mb-1">Our Studio</div>
                  <div className="text-white/80">123 Growth St, Digital District, <br /> San Francisco, CA 94103</div>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-white/30 text-sm">
            © {currentYear} Brandora Digital Marketing Agency. All rights reserved.
          </div>
          <div className="flex gap-8 text-sm text-white/30">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
