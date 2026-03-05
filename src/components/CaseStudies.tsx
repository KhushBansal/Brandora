import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";

const cases = [
  {
    title: "E-commerce Brand Growth",
    industry: "Retail",
    strategy: "Full-Funnel Meta Ads",
    result: "4.5X ROAS",
    image: "https://picsum.photos/seed/ecommerce/800/600",
  },
  {
    title: "Real Estate Lead Gen",
    industry: "Real Estate",
    strategy: "Google Search & Retargeting",
    result: "1,200+ Leads/Month",
    image: "https://picsum.photos/seed/realestate/800/600",
  },
  {
    title: "Startup Brand Launch",
    industry: "Tech",
    strategy: "Organic Social & PR",
    result: "50K+ Waitlist Signups",
    image: "https://picsum.photos/seed/startup/800/600",
  },
];

export default function CaseStudies() {
  return (
    <section id="work" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-end justify-between mb-20 gap-8">
          <div className="max-w-2xl">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-6xl font-bold tracking-tighter mb-6"
            >
              Case <span className="text-gradient">Studies</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-lg text-white/50"
            >
              Real results for real brands. Explore how we've helped businesses scale through strategic marketing systems.
            </motion.p>
          </div>
          <motion.button
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="px-8 py-4 rounded-full glass hover:bg-white/10 transition-colors font-bold flex items-center gap-2"
          >
            View All Work <ArrowUpRight size={20} />
          </motion.button>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {cases.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative rounded-[40px] overflow-hidden glass cursor-pointer"
            >
              <div className="aspect-[4/5] overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-60 group-hover:opacity-80"
                  referrerPolicy="no-referrer"
                />
              </div>
              
              <div className="absolute inset-0 bg-gradient-to-t from-brand-bg via-transparent to-transparent" />
              
              <div className="absolute bottom-0 left-0 right-0 p-8">
                <div className="flex items-center gap-2 mb-4">
                  <span className="px-3 py-1 rounded-full bg-brand-accent/20 text-brand-accent text-xs font-bold uppercase tracking-wider">
                    {item.industry}
                  </span>
                </div>
                
                <h3 className="text-2xl font-bold mb-2 group-hover:text-brand-accent transition-colors">
                  {item.title}
                </h3>
                
                <div className="flex items-center justify-between mt-6 pt-6 border-t border-white/10">
                  <div>
                    <div className="text-[10px] text-white/40 uppercase font-bold tracking-widest mb-1">Result</div>
                    <div className="text-xl font-display font-bold text-brand-accent-secondary">{item.result}</div>
                  </div>
                  <div className="w-12 h-12 rounded-full glass flex items-center justify-center group-hover:bg-brand-accent group-hover:text-white transition-all duration-300">
                    <ArrowUpRight size={20} />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
