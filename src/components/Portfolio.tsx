import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

interface PortfolioProps {
  categories?: string[];
  deployments: Array<{
    id: number | string;
    category: string;
    year: string;
    title: string;
    extracts: string;
    description: string;
    coverImage?: string;
    imageUrl?: string;
    galleryImages?: string[];
    location?: string;
  }>;
}

export default function Portfolio({ categories, deployments }: PortfolioProps) {
  const [activeFilter, setActiveFilter] = useState<string>("ALL");
  const [activeLightbox, setActiveLightbox] = useState<any | null>(null);

  const filterCategories = ["ALL", ...(categories || ["SUMMIT ARCHIVE", "BRAND ACTIVATION", "CORPORATE FORUM"])];

  const filteredItems = deployments.filter((item) => {
    if (activeFilter === "ALL") return true;
    return item.category === activeFilter;
  });

  return (
    <section 
      id="deployments" 
      className="w-full py-24 lg:py-32 border-b border-white/10 bg-black"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-16">
        {/* Header: elegant split layout with category title and frameless filter system */}
        <div className="flex flex-col lg:flex-row justify-between lg:items-end border-b border-white/10 pb-8 mb-16 gap-8">
          <div>
            <span 
              className="font-mono text-xs tracking-[0.3em] text-white/40 block mb-3 uppercase"
              id="portfolio-eyebrow"
            >
              PORTFOLIOS — ARCHIVE //
            </span>
            <h2 
              className="font-display font-black text-5xl md:text-7xl tracking-tighter text-white"
              id="portfolio-title"
            >
              Deployments.
            </h2>
          </div>

          {/* Right Filter Cluster: Clean navigation list without thick frames */}
          <div 
            className="flex flex-wrap gap-x-6 gap-y-3 items-center text-xs" 
            id="portfolio-filters"
          >
            {filterCategories.map((catName) => (
              <button
                key={catName}
                onClick={() => setActiveFilter(catName)}
                className={`font-mono transition-all duration-200 cursor-pointer uppercase py-1 tracking-[0.15em] select-none ${
                   activeFilter === catName
                    ? "text-white border-b-2 border-white font-bold"
                    : "text-white/45 hover:text-white border-b-2 border-transparent"
                }`}
                id={`filter-btn-${catName}`}
              >
                {catName === "ALL" ? "[ ALL ARCHIVES ]" : `[ ${catName} ]`}
              </button>
            ))}
          </div>
        </div>

        {/* Grid Architecture: High-fashion 2-column masonry grid */}
        <div 
          className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16"
          id="portfolio-grid"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => {
              const imageSrc = item.coverImage || item.imageUrl || "https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=2000";
              return (
                <motion.div
                  layout
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  key={item.id}
                  className="group flex flex-col relative"
                  id={`portfolio-card-${item.id}`}
                >
                  {/* Widescreen image with aspect-[16/10] */}
                  <div 
                    onClick={() => setActiveLightbox(item)}
                    className="w-full aspect-[16/10] overflow-hidden bg-white/[0.02] mb-5 border border-white/5 cursor-pointer"
                  >
                    <img 
                      src={imageSrc} 
                      alt={item.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700 ease-in-out cursor-pointer scroll-smooth scale-100 group-hover:scale-[1.02]"
                    />
                  </div>

                  {/* Bottom Meta Layer: typography sitting quietly beneath */}
                  <div className="flex flex-col gap-2">
                    <div className="flex justify-between items-baseline">
                      <h3 
                        onClick={() => setActiveLightbox(item)}
                        className="font-display font-bold text-lg md:text-xl text-white group-hover:text-white/85 transition-colors tracking-tight cursor-pointer"
                        id={`card-title-${item.id}`}
                      >
                        [ {item.title} ]
                      </h3>
                      <span 
                        className="font-mono text-xs tracking-wider text-white/50"
                        id={`card-year-${item.id}`}
                      >
                        [ {item.year} ]
                      </span>
                    </div>

                    {/* Subtext description & parameters */}
                    <p 
                      className="font-sans font-light text-sm text-white/50 leading-relaxed mt-1"
                      id={`card-desc-${item.id}`}
                    >
                      {item.description}
                    </p>

                    <div className="flex flex-wrap justify-between items-center text-[10px] font-mono tracking-widest text-white/30 pt-3 border-t border-white/5">
                      <span>LOC // {item.location || "HONG KONG / GBA"}</span>
                      <span>TAG // {item.extracts || "COMPLETED ARCHIVE"}</span>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>

      {/* PUBLIC UI: NESTED LIGHTBOX GALLERY MODAL */}
      <AnimatePresence>
        {activeLightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="z-[100] fixed inset-0 bg-black/95 overflow-y-auto p-6 md:p-16 flex flex-col justify-start"
            id="lightbox-overlay"
          >
            {/* Close button top right */}
            <button
              onClick={() => setActiveLightbox(null)}
              className="fixed top-6 right-6 md:top-10 md:right-10 font-mono text-xs tracking-widest text-white/60 hover:text-white transition-colors cursor-pointer bg-black/80 border border-white/20 px-4 py-2 uppercase font-bold z-[110]"
              id="btn-lightbox-close"
            >
              [ CLOSE ]
            </button>

            <div className="max-w-6xl mx-auto w-full mt-12 md:mt-20 space-y-10">
              <div className="border-b border-white/10 pb-6 relative">
                <span className="font-mono text-xs tracking-[0.3em] text-white/40 block mb-2 uppercase">
                  // DEPLOYMENT GALLERY MULTI-ITEM REAL-TIME IMAGING
                </span>
                <h3 className="font-display font-black text-3xl md:text-5xl text-white uppercase tracking-tight">
                  {activeLightbox.title}
                </h3>
                <div className="flex flex-wrap gap-x-6 gap-y-2 mt-4 text-xs font-mono text-white/40 uppercase">
                  <span>CAT // {activeLightbox.category}</span>
                  <span>LOC // {activeLightbox.location || "HONG KONG / GBA"}</span>
                  <span>YEAR // {activeLightbox.year}</span>
                  <span>ASSETS // {activeLightbox.extracts || "ALL COPIES"}</span>
                </div>
              </div>

              {/* Gallery Grid */}
              {activeLightbox.galleryImages && activeLightbox.galleryImages.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 pt-2">
                  {activeLightbox.galleryImages.map((gImg: string, idx: number) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.4, delay: idx * 0.05 }}
                      className="aspect-[16/10] overflow-hidden bg-neutral-900 border border-white/5 relative group/item"
                    >
                      <img
                        src={gImg}
                        alt={`Gallery asset ${idx + 1}`}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700 ease-in-out cursor-pointer"
                      />
                      <div className="absolute bottom-3 left-3 bg-black/60 font-mono text-[8px] text-white/50 tracking-wider px-2 py-0.5 border border-white/5 opacity-0 group-hover/item:opacity-100 transition-opacity uppercase">
                        FRAME {idx + 1} // CARET
                      </div>
                    </motion.div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-24 border border-dashed border-white/10 text-white/30 font-mono text-xs uppercase tracking-wider">
                  // No internal sub-gallery images uploaded for this deployment
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
