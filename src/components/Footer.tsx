import { motion } from "motion/react";
import LuxuryLogo from "./LuxuryLogo";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-brand-black border-t border-brand-gold/10 pt-24 pb-12">
      <div className="container mx-auto px-6">
        <div className="flex flex-col items-center text-center">
          <LuxuryLogo className="w-24 h-24 mb-8" />
          <h2 className="text-3xl font-display font-bold luxury-text-gradient tracking-tight mb-4">JAGX & JRI</h2>
          <p className="text-white/40 max-w-md mb-12">
            Pioneering the next generation of digital solutions. Research-driven, innovation-led, and masterfully crafted.
          </p>

          <div className="flex gap-8 mb-16">
            {["Services", "Tech Stack", "Process", "Pricing", "Portfolio"].map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase().replace(" ", "")}`}
                className="text-xs uppercase tracking-[0.2em] text-white/60 hover:text-brand-gold transition-colors"
              >
                {link}
              </a>
            ))}
          </div>

          <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-brand-gold/20 to-transparent mb-12" />

          <div className="flex flex-col md:flex-row justify-between items-center w-full text-white/30 text-[10px] uppercase tracking-[0.3em]">
            <p>&copy; {currentYear} JAGX & JRI (JagX Research & Innovation). All Rights Reserved.</p>
            <div className="flex gap-8 mt-4 md:mt-0">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
