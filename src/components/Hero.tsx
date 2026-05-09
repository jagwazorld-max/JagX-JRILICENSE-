import { motion } from "motion/react";
import LuxuryLogo from "./LuxuryLogo";
import { ArrowRight, MessageCircle } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 -left-20 w-[500px] h-[500px] bg-brand-green/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 -right-20 w-[600px] h-[600px] bg-brand-gold/10 rounded-full blur-[150px]" />
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20" />
      </div>

      <div className="container mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="flex flex-col items-center"
        >
          {/* Animated Large Logo */}
          <motion.div
            className="mb-12 relative"
            animate={{ 
              filter: ["drop-shadow(0 0 20px rgba(212,175,55,0.4))", "drop-shadow(0 0 40px rgba(212,175,55,0.6))", "drop-shadow(0 0 20px rgba(212,175,55,0.4))"],
            }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          >
            <LuxuryLogo className="w-48 h-48 md:w-64 md:h-64" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="text-sm md:text-base font-medium text-brand-gold uppercase tracking-[0.4em] mb-6"
          >
            JagX & JRI — Premium Digital Solutions
          </motion.h2>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="text-5xl md:text-8xl font-serif font-bold text-white mb-8 leading-tight tracking-tight"
          >
            Transforming Ideas Into <br />
            <span className="luxury-text-gradient">Digital Reality</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.8 }}
            className="max-w-2xl mx-auto text-lg md:text-xl text-white/60 mb-12"
          >
            Expert Website Development, Full Stack Solutions, AI Applications & High-End Digital Innovation. We build the future of the web.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 0.8 }}
            className="flex flex-col sm:flex-row gap-6 justify-center"
          >
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(212,175,55,0.3)" }}
              whileTap={{ scale: 0.95 }}
              className="bg-brand-gold text-brand-black px-10 py-5 rounded-full font-bold text-lg uppercase tracking-widest flex items-center gap-3 group"
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Build My Website Now
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </motion.button>

            <motion.a
              href="https://wa.me/2349160654415"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05, borderColor: "#D4AF37" }}
              whileTap={{ scale: 0.95 }}
              className="border-2 border-brand-gold/30 text-white px-10 py-5 rounded-full font-bold text-lg uppercase tracking-widest flex items-center gap-3 backdrop-blur-sm group"
            >
              <MessageCircle className="w-5 h-5 group-hover:text-brand-gold transition-colors" />
              Chat on WhatsApp
            </motion.a>
          </motion.div>
        </motion.div>
      </div>

      {/* Floating Particles or Glow points would go here if GSAP is used for canvas */}
    </section>
  );
}
