import { motion } from "motion/react";
import LuxuryLogo from "./LuxuryLogo";

export default function About() {
  return (
    <section id="about" className="py-24 bg-brand-black relative overflow-hidden">
      {/* Abstract Luxury Background */}
      <div className="absolute inset-0 z-0 opacity-10">
        <img 
          src="https://images.unsplash.com/photo-1557683316-973673baf926?auto=format&fit=crop&q=80&w=1600" 
          className="w-full h-full object-cover"
          alt="Abstract Background"
        />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="w-full lg:w-1/2 relative"
          >
            <div className="relative aspect-square max-w-md mx-auto">
              <div className="absolute inset-0 bg-brand-gold rounded-[4rem] rotate-6 opacity-20 blur-3xl animate-pulse" />
              <div className="relative z-10 w-full h-full glass-morphism rounded-[3rem] p-12 flex items-center justify-center border-brand-gold/20 shadow-2xl overflow-hidden">
                <LuxuryLogo className="w-full h-full opacity-90 drop-shadow-[0_0_30px_rgba(212,175,55,0.4)]" />
              </div>
            </div>
          </motion.div>

          <div className="w-full lg:w-1/2">
            <motion.h4
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-brand-gold uppercase tracking-[0.3em] text-sm mb-4 font-bold"
            >
              The Visionary Behind JRI
            </motion.h4>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-5xl font-serif font-bold text-white mb-8 leading-tight"
            >
              Excellence Driven by <br />
              <span className="luxury-text-gradient">Gbadamosi Tajudeen</span>
            </motion.h2>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="space-y-6 text-white/60 leading-relaxed text-lg"
            >
              <p>
                At <span className="text-brand-gold font-bold">JagX & JRI</span> (JagX Research & Innovation), we do not simply build websites; we engineer <span className="text-white">digital legacies</span>. Led by the strategic vision of Gbadamosi Tajudeen, our mission is to merge complex technical power with avant-garde design.
              </p>
              <p>
                Specializing in full-stack excellence and sophisticated AI integrations, JRI has emerged as the premier partner for high-net-worth founders and visionary enterprises seeking to dominate the digital frontier.
              </p>
              <p>
                Every brand has a story of ambition. We give that ambition the world-class digital platform it deserves—ensuring your presence is not just seen, but <span className="italic">remembered</span>.
              </p>
            </motion.div>

            <div className="mt-12 grid grid-cols-2 gap-12 border-t border-brand-gold/10 pt-10">
              <div>
                <h3 className="text-brand-gold text-4xl font-display font-bold mb-1">50+</h3>
                <p className="text-[10px] uppercase tracking-[0.3em] text-white/40 font-bold">Innovations Launched</p>
              </div>
              <div>
                <h3 className="text-brand-gold text-4xl font-display font-bold mb-1">99%</h3>
                <p className="text-[10px] uppercase tracking-[0.3em] text-white/40 font-bold">Elite Partner Satisfaction</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
