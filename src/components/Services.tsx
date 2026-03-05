import { motion } from "motion/react";
import { 
  Share2, 
  TrendingUp, 
  Palette, 
  Layout, 
  Search, 
  FileText, 
  ChevronRight 
} from "lucide-react";

const services = [
  {
    title: "Social Media Marketing",
    description: "Build a community and drive engagement across all major social platforms with strategic content.",
    icon: Share2,
    color: "from-purple-500/20 to-purple-500/0",
  },
  {
    title: "Performance Advertising",
    description: "Scale your revenue with data-driven paid campaigns on Google, Meta, and LinkedIn.",
    icon: TrendingUp,
    color: "from-blue-500/20 to-blue-500/0",
  },
  {
    title: "Brand Strategy",
    description: "Define your unique voice and visual identity to stand out in a crowded marketplace.",
    icon: Palette,
    color: "from-pink-500/20 to-pink-500/0",
  },
  {
    title: "Website & Funnel Design",
    description: "High-converting websites and landing pages designed to turn visitors into loyal customers.",
    icon: Layout,
    color: "from-cyan-500/20 to-cyan-500/0",
  },
  {
    title: "SEO & Organic Growth",
    description: "Dominate search results and drive consistent organic traffic to your business.",
    icon: Search,
    color: "from-emerald-500/20 to-emerald-500/0",
  },
  {
    title: "Content Marketing",
    description: "Strategic storytelling that builds authority and educates your audience through the funnel.",
    icon: FileText,
    color: "from-orange-500/20 to-orange-500/0",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-bold tracking-tighter mb-6"
          >
            Our <span className="text-gradient">Core Services</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-white/50 max-w-2xl mx-auto"
          >
            We provide end-to-end marketing solutions designed to scale your brand and drive measurable business results.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="group relative p-8 rounded-[32px] glass hover:bg-white/10 transition-all duration-500 overflow-hidden"
            >
              <div className={`absolute inset-0 bg-gradient-to-b ${service.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
              
              <div className="relative z-10">
                <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center mb-8 group-hover:scale-110 group-hover:bg-brand-accent transition-all duration-500">
                  <service.icon className="text-brand-accent group-hover:text-white transition-colors" size={28} />
                </div>
                
                <h3 className="text-2xl font-bold mb-4 group-hover:text-brand-accent transition-colors">
                  {service.title}
                </h3>
                
                <p className="text-white/50 mb-8 leading-relaxed group-hover:text-white/70 transition-colors">
                  {service.description}
                </p>
                
                <button className="flex items-center gap-2 text-sm font-bold text-white/40 group-hover:text-white transition-colors">
                  Learn More <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
