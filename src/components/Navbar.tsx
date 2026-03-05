import { motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { useState, useEffect } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Services", href: "#services" },
    { name: "Process", href: "#process" },
    { name: "Work", href: "#work" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 border-b border-white/10 ${
        scrolled 
          ? "bg-brand-bg/80 backdrop-blur-xl py-4 shadow-[0_8px_32px_rgba(0,0,0,0.4)]" 
          : "bg-brand-bg/20 backdrop-blur-md py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <a href="#" className="flex items-center gap-4 group">
          <img 
            src="https://i.ibb.co/Q771HM33/logo.png" 
            alt="Brandora Logo" 
            className="h-16 w-auto object-contain transition-transform group-hover:scale-105"
            referrerPolicy="no-referrer"
            onError={(e) => {
              e.currentTarget.src = "https://picsum.photos/seed/brandora-new/200/200";
            }}
          />
          <span className="text-3xl font-display font-bold tracking-tighter text-white group-hover:text-brand-accent transition-colors">
            BRANDORA
          </span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-2">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="px-5 py-2 rounded-full text-sm font-medium text-white/70 hover:text-white hover:bg-white/10 transition-all duration-300"
            >
              {link.name}
            </a>
          ))}
          <div className="w-px h-4 bg-white/10 mx-3" />
          <a
            href="#contact"
            className="px-8 py-3 rounded-full bg-white text-brand-bg text-sm font-bold hover:bg-brand-accent hover:text-white transition-all duration-300 shadow-lg hover:shadow-brand-accent/20"
          >
            Book a Call
          </a>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-white p-2 hover:bg-white/10 rounded-full transition-colors" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-full left-0 right-0 bg-brand-bg/95 backdrop-blur-2xl border-b border-white/10 p-6 md:hidden flex flex-col gap-4 shadow-2xl"
        >
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="px-4 py-3 rounded-2xl text-lg font-medium text-white/70 hover:text-white hover:bg-white/5 transition-all"
            >
              {link.name}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setIsOpen(false)}
            className="w-full text-center px-5 py-4 rounded-2xl bg-gradient-brand text-white font-bold shadow-xl"
          >
            Book a Call
          </a>
        </motion.div>
      )}
    </nav>
  );
}
