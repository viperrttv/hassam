import React, { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface TestimonialItem {
  id: number | string;
  quote: string;
  author: string;
  context: string;
}

interface TestimonialsProps {
  testimonials?: TestimonialItem[];
}

export default function Testimonials({ testimonials = [] }: TestimonialsProps) {
  const [activeTestimonialIndex, setActiveTestimonialIndex] = useState(0);

  const list = testimonials.length > 0 ? testimonials : [
    {
      id: 1,
      quote: "No validation testimonials loaded currently in the CMS state.",
      author: "SYSTEM ADVERTISER",
      context: "CHIEF OPERATIONS MANAGER / SYSTEM INTEL"
    }
  ];

  const handlePrev = () => {
    setActiveTestimonialIndex((prev) => (prev === 0 ? list.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveTestimonialIndex((prev) => (prev === list.length - 1 ? 0 : prev + 1));
  };

  const active = list[activeTestimonialIndex];

  return (
    <section 
      id="testimonials"
      className="w-full py-24 lg:py-32 border-b border-white/10 bg-black text-center relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-16 relative z-10 flex flex-col items-center">
        {/* Eyebrow and Header info */}
        <span 
          className="font-mono text-xs tracking-[0.3em] text-white/40 block mb-3 uppercase"
          id="testimonials-eyebrow"
        >
          VERIFIED VALIDATION LOGS //
        </span>
        <h2 
          className="font-display font-black text-4xl md:text-5xl lg:text-6xl tracking-tighter text-white mb-16 uppercase"
          id="testimonials-title"
        >
          Executive Feedback.
        </h2>

        {/* Decorative Large Background Quote Sign */}
        <div 
          className="font-display font-black text-[15rem] text-white/[0.015] absolute left-1/2 -translate-x-1/2 top-10 select-none pointer-events-none uppercase"
          id="testimonials-bg-quote"
        >
          “
        </div>

        {/* Quote Block layout with subtle navigation arrows */}
        <div className="w-full flex items-center justify-between gap-4 md:gap-16" id="quote-container">
          <button 
            type="button"
            onClick={handlePrev}
            className="p-4 border border-white/10 bg-white/[0.01] hover:border-white/30 text-white/40 hover:text-white transition-all duration-200 cursor-pointer rounded-none block select-none" 
            aria-label="Previous Testimonial"
            id="btn-prev-testimonial"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <div className="flex-grow max-w-3xl min-h-[220px] flex flex-col justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTestimonialIndex}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <blockquote 
                  className="font-sans font-light text-lg md:text-xl lg:text-2xl text-white/80 italic leading-relaxed mb-10"
                  id="testimonials-quote-text"
                >
                  "{active.quote}"
                </blockquote>
                
                {/* Citation Column labels */}
                <div className="flex flex-col items-center gap-2" id="citation-details">
                  <cite 
                    className="font-display font-bold text-sm sm:text-base text-white not-italic uppercase tracking-wider"
                    id="citation-signature"
                  >
                    {active.author}
                  </cite>
                  <span 
                    className="font-mono text-[10px] tracking-[0.25em] text-white/40 uppercase"
                    id="citation-context"
                  >
                    {active.context}
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <button 
            type="button"
            onClick={handleNext}
            className="p-4 border border-white/10 bg-white/[0.01] hover:border-white/30 text-white/40 hover:text-white transition-all duration-200 cursor-pointer rounded-none block select-none" 
            aria-label="Next Testimonial"
            id="btn-next-testimonial"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Carousel indicators dots */}
        <div className="flex items-center gap-2 mt-12" id="carousel-indicators">
          {list.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setActiveTestimonialIndex(idx)}
              className={`h-1.5 transition-all duration-300 cursor-pointer rounded-none ${
                idx === activeTestimonialIndex ? "w-8 bg-white" : "w-2 bg-white/20"
              }`}
              title={`Jump to index ${idx + 1}`}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
