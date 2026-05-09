import { motion } from "motion/react";
import { Check, Star } from "lucide-react";

const plans = [
  {
    name: "Basic Package",
    price: "₦150k - ₦250k",
    desc: "Perfect for startups and small brands looking for a professional start.",
    features: [
      "Modern Responsive Design",
      "Up to 5 Pages",
      "Contact Form Integration",
      "Basic SEO Setup",
      "1 Month Free Support",
      "Domain & Hosting Setup"
    ],
    highlight: false
  },
  {
    name: "Standard Package",
    price: "₦300k - ₦450k",
    desc: "Our most popular choice for businesses ready to scale and dominate.",
    features: [
      "Custom UI/UX Design",
      "Advanced E-commerce / CMS",
      "Up to 15 Pages",
      "Full SEO Optimization",
      "3 Months Premium Support",
      "Google Maps & Analytics",
      "Advanced Animations"
    ],
    highlight: true
  },
  {
    name: "Premium Package",
    price: "₦500k+",
    desc: "The ultimate digital infrastructure for industry leaders and visionaries.",
    features: [
      "Full Stack Custom Solution",
      "AI Application Integration",
      "Unlimited Scale & Pages",
      "Priority VIP Support",
      "Custom Dashboard/Portal",
      "Highest Level Security",
      "Full API Integrations"
    ],
    highlight: false
  }
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 bg-brand-black relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <h4 className="text-brand-gold uppercase tracking-[0.3em] text-sm mb-4">Investment Packages</h4>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-6">Choose Your <span className="luxury-text-gradient">Digital Tier</span></h2>
          <p className="text-white/40 max-w-2xl mx-auto">Transparent pricing for world-class craftsmanship. Tailored to your vision.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className={`p-10 rounded-[2rem] border transition-all duration-500 relative flex flex-col h-full ${
                plan.highlight 
                  ? "bg-brand-gold/5 border-brand-gold shadow-[0_0_40px_rgba(212,175,55,0.1)]" 
                  : "bg-brand-green/5 border-white/10 hover:border-brand-gold/30"
              }`}
            >
              {plan.highlight && (
                <div className="absolute -top-4 right-8 bg-brand-gold text-brand-black px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest flex items-center gap-1">
                  <Star size={12} fill="currentColor" />
                  Most Popular
                </div>
              )}

              <h3 className="text-2xl font-display font-bold text-white mb-2">{plan.name}</h3>
              <p className="text-brand-gold text-3xl font-bold mb-6">{plan.price}</p>
              <p className="text-white/50 text-sm mb-10 leading-relaxed">{plan.desc}</p>

              <div className="space-y-4 mb-10 flex-grow">
                {plan.features.map((feature) => (
                  <div key={feature} className="flex gap-3 text-sm">
                    <Check size={18} className="text-brand-gold shrink-0" />
                    <span className="text-white/80">{feature}</span>
                  </div>
                ))}
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`w-full py-4 rounded-2xl font-bold uppercase tracking-[0.2em] text-xs transition-colors ${
                  plan.highlight 
                    ? "bg-brand-gold text-brand-black hover:bg-brand-gold-bright" 
                    : "bg-white/5 text-white hover:bg-brand-gold hover:text-brand-black"
                }`}
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Get Started
              </motion.button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
