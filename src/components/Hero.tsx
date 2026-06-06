import React from "react";
import { motion } from "motion/react";

interface HeroProps {
  onExploreClick: () => void;
  onIntakeClick: () => void;
  content: {
    badge: string;
    headline: string;
    subtext: string;
    ctaPrimary: string;
    ctaSecondary: string;
  };
}

export default function Hero({ onExploreClick, onIntakeClick, content }: HeroProps) {
  return (
    <header 
      id="home"
      className="relative w-full min-h-[95vh] flex flex-col justify-center bg-black overflow-hidden border-b border-white/10"
    >
      {/* Cinematic Radial Ambient Light Source Overlay and Minimalist grid lines */}
      <div 
        className="absolute inset-0 bg-[radial-gradient(circle_at_20%_40%,rgba(255,255,255,0.06)_0%,transparent_60%)] pointer-events-none" 
        id="hero-ambient-gradient"
      />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.012)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.012)_1px,transparent_1px)] bg-[size:5rem_5rem] pointer-events-none" />

      <div className="w-full max-w-7xl mx-auto px-6 md:px-16 pt-32 pb-20 flex flex-col justify-center items-start text-left relative z-10">
        {/* Top Meta Badge */}
        <motion.div
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="font-mono text-xs tracking-[0.3em] text-white/50 mb-8 uppercase relative"
          id="hero-eyebrow"
        >
          {content.badge} //
        </motion.div>

        {/* Massive Luxury Editorial Headline */}
        <motion.h1
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          className="font-display font-black text-5xl md:text-8xl lg:text-[10rem] tracking-tighter leading-[0.88] text-white uppercase select-none max-w-6xl mb-8 relative font-black whitespace-pre-line"
          id="hero-headline"
        >
          {content.headline}
        </motion.h1>

        {/* Subtext Description */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
          className="font-sans font-normal text-base md:text-lg leading-relaxed text-white/60 max-w-xl mb-12 relative"
          id="hero-subtext"
        >
          {content.subtext}
        </motion.p>

        {/* Action CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
          className="flex flex-row flex-wrap gap-6 w-full sm:w-auto relative"
          id="hero-ctas"
        >
          <button
            onClick={onIntakeClick}
            className="font-mono text-xs tracking-[0.2em] text-black bg-white px-8 py-4 font-bold hover:bg-white/90 transition-all duration-200 uppercase text-center cursor-pointer border border-white"
            id="btn-intake-hero"
          >
            {content.ctaPrimary}
          </button>
          <button
            onClick={onExploreClick}
            className="font-mono text-xs tracking-[0.2em] text-white bg-transparent border border-white/30 px-8 py-4 font-bold hover:border-white hover:bg-white/5 transition-all duration-200 uppercase text-center cursor-pointer"
            id="btn-explore-hero"
          >
            {content.ctaSecondary}
          </button>
        </motion.div>
      </div>
    </header>
  );
}
