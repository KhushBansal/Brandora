import { motion } from "motion/react";
import { Quote, Star } from "lucide-react";

const testimonials = [
  {
    quote: "Brandora transformed our marketing strategy and helped us scale faster than we imagined. Their data-driven approach is a game changer.",
    author: "Sarah Jenkins",
    role: "CEO, LuxeRetail",
    image: "https://i.pravatar.cc/150?u=sarah",
  },
  {
    quote: "The team at Brandora doesn't just post content; they build systems. Our lead quality has improved significantly since we started working with them.",
    author: "Michael Chen",
    role: "Founder, TechFlow",
    image: "https://i.pravatar.cc/150?u=michael",
  },
  {
    quote: "Professional, creative, and results-oriented. They truly understand what it takes to grow a brand in today's digital landscape.",
    author: "Elena Rodriguez",
    role: "Marketing Director, EstatePro",
    image: "https://i.pravatar.cc/150?u=elena",
  },
];

export default function Testimonials() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-bold tracking-tighter mb-6"
          >
            What Our <span className="text-gradient">Clients Say</span>
          </motion.h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, index) => (
            <motion.div
              key={t.author}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="p-8 rounded-[32px] glass relative group"
            >
              <Quote className="absolute top-8 right-8 text-brand-accent/20 group-hover:text-brand-accent/40 transition-colors" size={48} />
              
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} className="fill-brand-accent text-brand-accent" />
                ))}
              </div>
              
              <p className="text-lg text-white/80 mb-8 italic leading-relaxed">
                "{t.quote}"
              </p>
              
              <div className="flex items-center gap-4">
                <img
                  src={t.image}
                  alt={t.author}
                  className="w-12 h-12 rounded-full object-cover border-2 border-brand-accent/30"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <div className="font-bold">{t.author}</div>
                  <div className="text-xs text-white/40 uppercase tracking-wider font-semibold">{t.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
