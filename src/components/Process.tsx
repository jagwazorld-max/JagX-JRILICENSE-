import { motion } from "motion/react";
import { Search, PenTool, Code, TestTube, Rocket, HeartHandshake } from "lucide-react";

const steps = [
  {
    title: "Discovery & Strategy",
    desc: "We dive deep into your brand, goals, and target audience to map out the perfect digital roadmap.",
    icon: Search
  },
  {
    title: "Design & UX",
    desc: "Crafting a visually stunning and highly intuitive user experience that sets you apart.",
    icon: PenTool
  },
  {
    title: "Agile Development",
    desc: "Building your solution with clean, efficient code and real-time progress updates.",
    icon: Code
  },
  {
    title: "Testing & Quality",
    desc: "Rigorous quality assurance to ensure your product is flawless across all devices.",
    icon: TestTube
  },
  {
    title: "Launch & Go-Live",
    desc: "Executing a smooth deployment and ensuring your brand makes a powerful first impression.",
    icon: Rocket
  },
  {
    title: "Support & Growth",
    desc: "Ongoing maintenance and strategic updates to keep your platform ahead of the curve.",
    icon: HeartHandshake
  }
];

export default function Process() {
  return (
    <section id="process" className="py-24 bg-brand-black">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <h4 className="text-brand-gold uppercase tracking-[0.3em] text-sm mb-4">How JRI Works</h4>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-6">Our Path to <span className="luxury-text-gradient">Excellence</span></h2>
          <p className="text-white/40 max-w-2xl mx-auto">A seamless, expert journey from initial spark to global launch.</p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-[1px] bg-gradient-to-b from-brand-gold/50 via-brand-gold/10 to-transparent hidden md:block" />

          <div className="space-y-24 relative">
            {steps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className={`flex flex-col md:flex-row items-center gap-8 ${index % 2 === 0 ? "md:text-right" : "md:flex-row-reverse md:text-left"}`}
              >
                <div className="flex-1">
                  <h3 className="text-2xl font-display font-bold text-white mb-4">{step.title}</h3>
                  <p className="text-white/50">{step.desc}</p>
                </div>

                <div className="relative z-10">
                  <div className="w-16 h-16 bg-brand-gold flex items-center justify-center rounded-2xl shadow-[0_0_20px_rgba(212,175,55,0.4)]">
                    <step.icon size={28} className="text-brand-black" />
                  </div>
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 bg-brand-gold/10 rounded-full blur-xl" />
                </div>

                <div className="flex-1 hidden md:block" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
