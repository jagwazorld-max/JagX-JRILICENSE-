import { motion } from "motion/react";

const stack = [
  { name: "React", icon: "https://cdn.worldvectorlogo.com/logos/react-2.svg" },
  { name: "Next.js", icon: "https://static-00.iconduck.com/assets.00/next-js-icon-512x512-zuauq406.png" },
  { name: "Node.js", icon: "https://cdn.worldvectorlogo.com/logos/nodejs-icon.svg" },
  { name: "Express", icon: "https://cdn.worldvectorlogo.com/logos/express-109.svg" },
  { name: "Python", icon: "https://cdn.worldvectorlogo.com/logos/python-5.svg" },
  { name: "Django", icon: "https://cdn.worldvectorlogo.com/logos/django.svg" },
  { name: "Tailwind", icon: "https://cdn.worldvectorlogo.com/logos/tailwind-css-2.svg" },
  { name: "Framer", icon: "https://cdn.worldvectorlogo.com/logos/framer-motion.svg" },
  { name: "MongoDB", icon: "https://cdn.worldvectorlogo.com/logos/mongodb-icon-1.svg" },
  { name: "PostgreSQL", icon: "https://cdn.worldvectorlogo.com/logos/postgresql.svg" },
  { name: "OpenAI", icon: "https://cdn.worldvectorlogo.com/logos/openai-2.svg" },
  { name: "Firebase", icon: "https://cdn.worldvectorlogo.com/logos/firebase-1.svg" },
];

export default function TechStack() {
  return (
    <section id="tech" className="py-24 bg-brand-black border-y border-brand-gold/5 overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h4
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-brand-gold uppercase tracking-[0.3em] text-sm mb-4"
          >
            Technology Stack
          </motion.h4>
          <h2 className="text-4xl font-serif font-bold text-white mb-4">Our Modern Ecosystem</h2>
          <p className="text-white/40">We use only the most powerful and scalable technologies.</p>
        </div>

        <div className="flex flex-wrap justify-center gap-8 md:gap-16">
          {stack.map((item, index) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ y: -5, scale: 1.1 }}
              className="flex flex-col items-center gap-4 group"
            >
              <div className="w-16 h-16 md:w-20 md:h-20 glass-morphism rounded-2xl p-4 flex items-center justify-center transition-all duration-300 group-hover:border-brand-gold/50 group-hover:glow-gold">
                <img 
                  src={item.icon} 
                  alt={item.name} 
                  className="w-full h-full object-contain filter grayscale group-hover:grayscale-0 transition-all duration-500" 
                  referrerPolicy="no-referrer"
                />
              </div>
              <span className="text-xs font-bold text-white/30 uppercase tracking-widest group-hover:text-brand-gold transition-colors">
                {item.name}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
