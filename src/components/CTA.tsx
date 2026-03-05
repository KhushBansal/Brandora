import { motion } from "motion/react";
import { ArrowRight, Calendar } from "lucide-react";

export default function CTA() {
  return (
    <section id="contact" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative rounded-[60px] overflow-hidden bg-gradient-brand p-12 md:p-24 text-center"
        >
          {/* Decorative Elements */}
          <div className="absolute top-0 left-0 w-full h-full opacity-20 pointer-events-none">
            <div className="absolute top-10 left-10 w-64 h-64 bg-white rounded-full blur-[100px]" />
            <div className="absolute bottom-10 right-10 w-64 h-64 bg-black rounded-full blur-[100px]" />
          </div>

          <div className="relative z-10 max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-7xl font-bold tracking-tighter text-white mb-8">
              Ready to Scale <br /> Your Brand?
            </h2>
            <p className="text-xl text-white/80 mb-12 leading-relaxed">
              Let’s build a marketing system that drives real growth. Book your free strategy call today and discover your brand's true potential.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <button className="w-full sm:w-auto px-10 py-5 rounded-full bg-white text-brand-bg font-bold text-lg hover:scale-105 transition-transform flex items-center justify-center gap-2 shadow-2xl">
                <Calendar size={20} /> Book a Strategy Call
              </button>
              <button className="w-full sm:w-auto px-10 py-5 rounded-full glass text-white font-bold text-lg hover:bg-white/10 transition-colors flex items-center justify-center gap-2">
                Contact Us <ArrowRight size={20} />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
