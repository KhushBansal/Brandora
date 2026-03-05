import { motion } from "motion/react";
import { ArrowRight, Play } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-32 md:pt-40 overflow-hidden">
      {/* Animated Background Blobs */}
      <div className="absolute top-1/4 -left-20 w-[40vw] h-[40vw] bg-brand-accent/20 rounded-full blur-[120px] animate-pulse" />
      <div className="absolute bottom-1/4 -right-20 w-[35vw] h-[35vw] bg-brand-accent-secondary/20 rounded-full blur-[120px] animate-pulse delay-700" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-brand-accent animate-ping" />
          <span className="text-xs font-semibold tracking-wider uppercase text-white/70">
            Marketing for the Ambitious
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="text-5xl md:text-8xl font-bold tracking-tighter leading-[1.1] mb-8"
        >
          Marketing That Drives <br />
          <span className="text-gradient">Real Growth</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          className="max-w-2xl mx-auto text-lg md:text-xl text-white/60 mb-12 leading-relaxed"
        >
          Brandora helps ambitious brands scale with strategy, creativity, and performance marketing systems designed for measurable results.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6"
        >
          <button className="group relative px-8 py-4 rounded-full bg-gradient-brand text-white font-bold text-lg overflow-hidden transition-all hover:scale-105 active:scale-95 shadow-[0_0_40px_rgba(139,92,246,0.3)]">
            <span className="relative z-10 flex items-center gap-2">
              Get a Free Strategy Call <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </span>
          </button>
          
          <button className="flex items-center gap-3 text-lg font-semibold text-white hover:text-brand-accent transition-colors group">
            <div className="w-12 h-12 rounded-full glass flex items-center justify-center group-hover:bg-white/10 transition-colors">
              <Play size={18} fill="currentColor" />
            </div>
            View Our Work
          </button>
        </motion.div>
      </div>

      {/* Hero Visual Element */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, delay: 0.8 }}
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-5xl h-[30vh] md:h-[40vh] pointer-events-none"
      >
        <div className="w-full h-full glass rounded-t-[40px] border-b-0 opacity-40 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-t from-brand-bg via-transparent to-transparent" />
          <div className="grid grid-cols-12 gap-4 p-8 h-full">
            {[...Array(12)].map((_, i) => (
              <div key={i} className="flex flex-col justify-end gap-2">
                <div 
                  className="w-full bg-gradient-brand rounded-t-lg opacity-30" 
                  style={{ height: `${Math.random() * 80 + 20}%` }} 
                />
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
