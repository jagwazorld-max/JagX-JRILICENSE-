import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X } from "lucide-react";
import LuxuryLogo from "./LuxuryLogo";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Services", href: "#services" },
    { name: "Tech Stack", href: "#tech" },
    { name: "Process", href: "#process" },
    { name: "Pricing", href: "#pricing" },
    { name: "Portfolio", href: "#portfolio" },
    { name: "About", href: "#about" },
  ];

  return (
    <>
      <motion.nav
        className={`fixed top-0 left-0 w-full z-40 transition-all duration-500 px-6 md:px-12 py-4 ${
          isScrolled ? "bg-brand-black/80 backdrop-blur-md border-b border-brand-gold/10 py-2" : "bg-transparent"
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <a href="#" className="flex items-center gap-3 group">
            <LuxuryLogo className="w-10 h-10 md:w-12 md:h-12 group-hover:scale-110 transition-transform duration-300" />
            <div className="hidden sm:block">
              <h1 className="text-lg md:text-xl font-display font-bold luxury-text-gradient tracking-tight">JAGX & JRI</h1>
              <p className="text-[8px] md:text-[10px] text-brand-gold uppercase tracking-[0.2em] opacity-80">Research & Innovation</p>
            </div>
          </a>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium uppercase tracking-widest text-white/70 hover:text-brand-gold transition-colors duration-300 relative group"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-brand-gold transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <motion.button
              className="hidden sm:block bg-brand-gold text-brand-black px-6 py-2.5 rounded-full font-bold text-xs uppercase tracking-widest hover:bg-brand-gold-bright transition-colors shadow-lg shadow-brand-gold/20"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Consult Now
            </motion.button>
            
            {/* Mobile Menu Toggle */}
            <button 
              className="lg:hidden text-brand-gold p-2 glass-morphism rounded-lg"
              onClick={() => setIsMobileMenuOpen(true)}
            >
              <Menu size={24} />
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-brand-black/90 backdrop-blur-sm z-[60]"
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 h-full w-[80%] max-w-sm bg-brand-black border-l border-brand-gold/20 z-[70] p-8 flex flex-col shadow-2xl"
            >
              <div className="flex items-center justify-between mb-16">
                <LuxuryLogo className="w-12 h-12" />
                <button 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-brand-gold p-2 hover:bg-brand-gold/10 rounded-full transition-colors"
                >
                  <X size={32} />
                </button>
              </div>

              <div className="flex flex-col gap-8">
                {navLinks.map((link, i) => (
                  <motion.a
                    initial={{ x: 20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: i * 0.1 }}
                    key={link.name}
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="text-2xl font-serif font-bold text-white hover:text-brand-gold transition-colors flex items-center justify-between group"
                  >
                    {link.name}
                    <motion.div 
                      className="w-4 h-4 rounded-full border border-brand-gold/30 group-hover:bg-brand-gold transition-all" 
                    />
                  </motion.a>
                ))}
              </div>

              <div className="mt-auto pt-10 border-t border-brand-gold/10">
                <p className="text-[10px] text-brand-gold/40 uppercase tracking-[0.3em] mb-4">Direct Contact</p>
                <a href="tel:+2349160654415" className="text-white font-bold block mb-2 hover:text-brand-gold transition-colors">+234 916 065 4415</a>
                <a href="mailto:jagwaxresearchinnovation@gmail.com" className="text-white/60 text-sm block hover:text-brand-gold transition-colors">jagwaxresearchinnovation@gmail.com</a>
                
                <button
                  className="w-full mt-8 bg-brand-gold text-brand-black py-4 rounded-xl font-bold uppercase tracking-widest text-xs"
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  Build My Website
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
