import { motion } from "motion/react";
import { 
  Globe, 
  Code2, 
  ShoppingCart, 
  Coffee, 
  BrainCircuit, 
  Database, 
  Smartphone, 
  TrendingUp, 
  Settings 
} from "lucide-react";

const services = [
  {
    title: "Modern Business Websites",
    desc: "Sleek, professional landing pages and corporate sites built for performance.",
    icon: Globe,
    color: "from-blue-500/20 to-brand-green/20"
  },
  {
    title: "Full Stack Development",
    desc: "Robust end-to-end web applications with powerful backend logic.",
    icon: Code2,
    color: "from-purple-500/20 to-brand-green/20"
  },
  {
    title: "E-commerce Stores",
    desc: "Premium online shops with secure payment integration and smooth UX.",
    icon: ShoppingCart,
    color: "from-brand-gold/20 to-brand-green/20"
  },
  {
    title: "Restaurant & Booking",
    desc: "Custom systems for table reservations and food ordering.",
    icon: Coffee,
    color: "from-orange-500/20 to-brand-green/20"
  },
  {
    title: "AI Applications",
    desc: "Intelligent tools and automation using cutting-edge AI integrations.",
    icon: BrainCircuit,
    color: "from-cyan-500/20 to-brand-green/20"
  },
  {
    title: "Data Management",
    desc: "Systems for efficient collection, storage, and analysis of your data.",
    icon: Database,
    color: "from-indigo-500/20 to-brand-green/20"
  },
  {
    title: "Responsive Web Apps",
    desc: "Mobile-first applications that look flawless on any device.",
    icon: Smartphone,
    color: "from-emerald-500/20 to-brand-green/20"
  },
  {
    title: "Digital Marketing & SEO",
    desc: "Strategic solutions to scale your online presence and ranking.",
    icon: TrendingUp,
    color: "from-yellow-500/20 to-brand-green/20"
  },
  {
    title: "Custom Tech Solutions",
    desc: "Specialized portals and tools tailored to your unique needs.",
    icon: Settings,
    color: "from-red-500/20 to-brand-green/20"
  }
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-brand-black relative">
      {/* Background Decorative Element */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-brand-gold/5 blur-[120px] pointer-events-none" />
      
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <motion.h4 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-brand-gold uppercase tracking-[0.3em] text-sm mb-4 font-bold"
          >
            What We Build
          </motion.h4>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-serif font-bold text-white mb-6"
          >
            Digital Innovations Crafted to <br />
            <span className="luxury-text-gradient">Perfection</span>
          </motion.h2>
          <p className="text-white/40 max-w-2xl mx-auto text-lg">
            From high-converting landing pages to complex enterprise systems, we deliver premium solutions that drive growth.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ 
                y: -15,
                transition: { duration: 0.3, ease: "easeOut" }
              }}
              className="glass-morphism p-10 rounded-[2.5rem] relative group cursor-default transition-all duration-500"
            >
              {/* Card Gradient Background & Glow */}
              <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-100 transition-all duration-700 rounded-[2.5rem]`} />
              <div className="absolute -inset-1 bg-brand-gold/5 opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-700" />
              
              <div className="relative z-10">
                <div className="w-16 h-16 bg-brand-gold/10 rounded-2xl flex items-center justify-center mb-10 group-hover:bg-brand-gold shadow-lg group-hover:shadow-brand-gold/40 transition-all duration-500 transform group-hover:rotate-6">
                  <service.icon size={32} className="text-brand-gold group-hover:text-brand-black transition-colors duration-500" />
                </div>
                
                <h3 className="text-2xl font-display font-bold text-white mb-6 group-hover:text-brand-gold-bright transition-all duration-300">
                  {service.title}
                </h3>
                
                <p className="text-white/50 group-hover:text-white/90 leading-relaxed transition-colors duration-300 text-base">
                  {service.desc}
                </p>

                <div className="mt-10 flex items-center text-brand-gold font-bold text-xs uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0">
                  Explore Solution
                  <div className="ml-3 w-10 h-[1px] bg-brand-gold group-hover:w-16 transition-all duration-500" />
                </div>
              </div>

              {/* Sophisticated border accent on hover */}
              <div className="absolute bottom-0 left-0 w-0 h-[2px] bg-brand-gold group-hover:w-full transition-all duration-1000 delay-100" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
