import { motion } from "motion/react";
import { CheckCircle2 } from "lucide-react";

export default function About() {
  const points = [
    "Strategic Branding",
    "Data-Driven Campaigns",
    "Scalable Marketing Systems",
    "Conversion Optimization",
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-6xl font-bold tracking-tighter leading-tight mb-8">
              We Build <span className="text-gradient">Growth Systems</span>, <br />
              Not Just Campaigns
            </h2>
            <p className="text-lg text-white/60 mb-8 leading-relaxed">
              Brandora is a performance-driven digital marketing agency focused on helping businesses grow through strategic branding, data-driven campaigns, and scalable marketing systems.
            </p>
            <p className="text-lg text-white/60 mb-12 leading-relaxed">
              Instead of random content posting, we build structured marketing funnels designed to generate leads, improve conversions, and drive long-term growth.
            </p>
            
            <div className="grid grid-cols-2 gap-4">
              {points.map((point) => (
                <div key={point} className="flex items-center gap-3">
                  <CheckCircle2 className="text-brand-accent" size={20} />
                  <span className="text-sm font-medium text-white/80">{point}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-square rounded-[40px] overflow-hidden glass p-4">
              <img
                src="https://picsum.photos/seed/agency/800/800"
                alt="Brandora Agency"
                className="w-full h-full object-cover rounded-[32px] opacity-80"
                referrerPolicy="no-referrer"
              />
            </div>
            
            {/* Floating Stats Card */}
            <div className="absolute -bottom-6 -left-6 glass p-6 rounded-2xl shadow-2xl">
              <div className="text-3xl font-bold text-brand-accent">98%</div>
              <div className="text-xs font-semibold text-white/50 uppercase tracking-wider">
                Client Retention
              </div>
            </div>
            
            <div className="absolute -top-6 -right-6 glass p-6 rounded-2xl shadow-2xl">
              <div className="text-3xl font-bold text-brand-accent-secondary">10X</div>
              <div className="text-xs font-semibold text-white/50 uppercase tracking-wider">
                Average ROI
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
