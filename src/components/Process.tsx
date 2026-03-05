import { motion } from "motion/react";

const steps = [
  {
    number: "01",
    title: "Discover",
    description: "We deeply understand the brand, audience, and growth opportunities through thorough market research.",
  },
  {
    number: "02",
    title: "Strategy",
    description: "We design a data-backed marketing system tailored to your specific goals and target audience.",
  },
  {
    number: "03",
    title: "Execute",
    description: "We launch creative campaigns across platforms, ensuring every touchpoint is optimized for conversion.",
  },
  {
    number: "04",
    title: "Scale",
    description: "We optimize performance based on real-time data and scale revenue to new heights.",
  },
];

export default function Process() {
  return (
    <section id="process" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-20">
          <motion.h2
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-bold tracking-tighter mb-6"
          >
            Our <span className="text-gradient">Proven Process</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-white/50 max-w-2xl"
          >
            A systematic approach to driving growth that removes guesswork and delivers predictable results.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 relative">
          {/* Connecting Line (Desktop) */}
          <div className="hidden lg:block absolute top-12 left-0 right-0 h-px bg-white/10 -z-10" />

          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="relative"
            >
              <div className="w-24 h-24 rounded-full glass flex items-center justify-center mb-8 border-brand-accent/30 group hover:border-brand-accent transition-colors duration-500">
                <span className="text-3xl font-display font-bold text-brand-accent">
                  {step.number}
                </span>
              </div>
              
              <h3 className="text-2xl font-bold mb-4">{step.title}</h3>
              <p className="text-white/50 leading-relaxed">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
