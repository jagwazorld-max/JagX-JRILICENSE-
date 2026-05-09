import { motion } from "motion/react";

export default function LuxuryLogo({ className = "w-20 h-20" }: { className?: string }) {
  return (
    <motion.div 
      className={`relative ${className}`}
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 1, ease: "easeOut" }}
    >
      <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-[0_0_15px_rgba(212,175,55,0.4)]">
        {/* Main Circle */}
        <circle cx="100" cy="100" r="95" fill="#0A3D2F" stroke="#D4AF37" strokeWidth="4" />
        
        {/* Inner Decorative Ring */}
        <circle cx="100" cy="100" r="80" fill="none" stroke="#D4AF37" strokeWidth="1" strokeDasharray="4 4" opacity="0.6" />
        
        {/* Leopard Head Silhouette (Simplified Luxury Style) */}
        <path 
          d="M100 65 C85 65 75 80 75 95 C75 110 85 130 100 135 C115 130 125 110 125 95 C125 80 115 65 100 65 Z" 
          fill="#D4AF37"
        />
        <path d="M85 85 Q90 80 95 85" stroke="#0A3D2F" fill="none" strokeWidth="2" />
        <path d="M105 85 Q110 80 115 85" stroke="#0A3D2F" fill="none" strokeWidth="2" />
        <circle cx="90" cy="90" r="2" fill="#050505" />
        <circle cx="110" cy="90" r="2" fill="#050505" />
        <path d="M95 105 Q100 112 105 105" stroke="#0A3D2F" fill="none" strokeWidth="2" />
        
        {/* Decorative Leopard Spots */}
        {[...Array(8)].map((_, i) => (
          <circle key={i} cx={100 + Math.cos(i * 45) * 60} cy={100 + Math.sin(i * 45) * 60} r="4" fill="#D4AF37" opacity="0.8" />
        ))}

        {/* Text Curving Top/Bottom */}
        <defs>
          <path id="topCurve" d="M 40, 100 A 60, 60 0 0, 1 160, 100" />
          <path id="bottomCurve" d="M 40, 100 A 60, 60 0 0, 0 160, 100" />
        </defs>
        <text className="font-bold text-[18px] uppercase tracking-widest" fill="#D4AF37">
          <textPath xlinkHref="#topCurve" startOffset="50%" textAnchor="middle">JAGX</textPath>
        </text>
        <text className="font-bold text-[18px] uppercase tracking-widest" fill="#D4AF37">
          <textPath xlinkHref="#bottomCurve" startOffset="50%" textAnchor="middle">JRI</textPath>
        </text>
      </svg>
      
      {/* Pulse Effect */}
      <motion.div 
        className="absolute inset-0 rounded-full border border-brand-gold opacity-20"
        animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0, 0.2] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      />
    </motion.div>
  );
}
