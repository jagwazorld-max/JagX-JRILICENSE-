/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import TechStack from "./components/TechStack";
import Process from "./components/Process";
import Pricing from "./components/Pricing";
import Portfolio from "./components/Portfolio";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";
import { motion, useScroll, useSpring } from "motion/react";

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <main className="relative">
      {/* Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[2px] bg-brand-gold z-[100] origin-left"
        style={{ scaleX }}
      />

      <Navbar />
      <Hero />
      <Services />
      <div className="bg-brand-black">
        <TechStack />
        <Process />
        <Pricing />
        <Portfolio />
        <About />
        <Contact />
      </div>
      <Footer />
      <WhatsAppButton />
    </main>
  );
}
