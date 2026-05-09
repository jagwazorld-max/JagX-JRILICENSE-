import { motion } from "motion/react";
import { ExternalLink } from "lucide-react";

const projects = [
  {
    title: "Le Noir Royale",
    type: "Premium Dining & Reservation",
    img: "https://images.unsplash.com/photo-1550966841-3ee4ad6b10d4?auto=format&fit=crop&q=80&w=1200",
    link: "#",
    desc: "A luxury reservation platform for elite dine-in experiences."
  },
  {
    title: "Vortex Analytics",
    type: "AI-Powered Data Dashboard",
    img: "https://images.unsplash.com/photo-1551288049-bbda4833effb?auto=format&fit=crop&q=80&w=1200",
    link: "#",
    desc: "Complex data visualization simplified for executive decision makers."
  },
  {
    title: "Aura E-Commerce",
    type: "Bespoke Fashion Experience",
    img: "https://images.unsplash.com/photo-1441984904996-e0b6ba687e12?auto=format&fit=crop&q=80&w=1200",
    link: "#",
    desc: "Seamless shopping interface for a high-end luxury fashion brand."
  },
  {
    title: "EcoSmart Systems",
    type: "Industrial IoT Management",
    img: "https://images.unsplash.com/photo-1518173946687-a4c8a98039f5?auto=format&fit=crop&q=80&w=1200",
    link: "#",
    desc: "Full-stack control portal for smart factory automation."
  }
];

export default function Portfolio() {
  return (
    <section id="portfolio" className="py-24 bg-brand-black">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-end justify-between gap-8 mb-20">
          <div className="max-w-xl">
            <h4 className="text-brand-gold uppercase tracking-[0.3em] text-sm mb-4 font-bold">Our Selected Works</h4>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-0 leading-tight">Masterpieces of <br /><span className="luxury-text-gradient">Digital Architecture</span></h2>
          </div>
          <p className="text-white/40 max-w-sm mb-2 text-lg">Every pixel is engineered with intent, ensuring your brand stands in an elite league of its own.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.8 }}
              viewport={{ once: true }}
              className="group cursor-pointer"
            >
              <div className="relative aspect-[16/11] overflow-hidden rounded-[3rem] border border-white/5 group-hover:border-brand-gold/30 transition-all duration-700 shadow-2xl">
                <img 
                  src={project.img} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                
                {/* Visual Overlay on Hover */}
                <div className="absolute inset-0 bg-brand-black/80 opacity-0 group-hover:opacity-100 transition-opacity duration-500 p-12 flex flex-col justify-end">
                  <p className="text-brand-gold text-sm font-bold uppercase tracking-widest mb-4 translate-y-8 group-hover:translate-y-0 transition-transform duration-700">Explore Project</p>
                  <p className="text-white/70 text-lg mb-8 translate-y-8 group-hover:translate-y-0 transition-transform duration-700 delay-100">{project.desc}</p>
                  <motion.button
                    whileHover={{ scale: 1.1, backgroundColor: "#E8B923" }}
                    whileTap={{ scale: 0.9 }}
                    className="bg-brand-gold text-brand-black p-5 rounded-full shadow-2xl w-fit translate-y-8 group-hover:translate-y-0 transition-transform duration-700 delay-200"
                  >
                    <ExternalLink size={28} />
                  </motion.button>
                </div>
                
                {/* Badge */}
                <div className="absolute top-8 left-8 glass-morphism py-2 px-5 rounded-full text-[10px] text-brand-gold font-bold uppercase tracking-widest border-brand-gold/20">
                  Innovation Focus
                </div>
              </div>
              
              <div className="mt-10 flex justify-between items-start">
                <div>
                  <h3 className="text-3xl font-display font-bold text-white group-hover:luxury-text-gradient transition-all duration-500">{project.title}</h3>
                  <p className="text-brand-gold/60 uppercase tracking-[0.2em] text-[11px] font-bold mt-2">{project.type}</p>
                </div>
                <div className="h-[1px] w-0 group-hover:w-32 bg-brand-gold transition-all duration-700 delay-100 mt-4" />
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-24 text-center">
           <motion.button
             whileHover={{ scale: 1.05, boxShadow: "0 0 40px rgba(212,175,55,0.2)" }}
             className="text-brand-gold border-2 border-brand-gold/50 px-16 py-5 rounded-full uppercase font-bold tracking-[0.4em] text-xs hover:bg-brand-gold hover:text-brand-black transition-all duration-300"
           >
             The Global Portfolio
           </motion.button>
        </div>
      </div>
    </section>
  );
}
