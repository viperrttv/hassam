import React from "react";
import { ShieldAlert } from "lucide-react";
import { SERVICES } from "../data";

export default function Services() {
  return (
    <section 
      id="services"
      className="w-full py-24 lg:py-32 border-b border-white/10 bg-black"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-16">
        {/* Capability Core Header */}
        <div className="mb-16 border-b border-white/10 pb-6">
          <span 
            className="font-mono text-xs tracking-[0.3em] text-white/40 block mb-3 uppercase"
            id="services-eyebrow"
          >
            CAPABILITY CORE //
          </span>
          <h2 
            className="font-display font-black text-5xl md:text-7xl tracking-tighter text-white"
            id="services-title"
          >
            Core Competencies.
          </h2>
        </div>

        {/* Services Grid (Borderless list rows separated by horizontal lines) */}
        <div 
          className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-20"
          id="services-grid"
        >
          {SERVICES.map((srv) => (
            <div
              key={srv.id}
              className="flex flex-col justify-start h-auto relative py-6 border-b lg:border-b-0 lg:border-r border-white/10 lg:last:border-r-0 lg:pr-8 last:border-b-0"
              id={`service-card-${srv.id}`}
            >
              <div>
                {/* ID Indicator */}
                <span 
                  className="font-mono font-black text-4xl text-white/20 tracking-tighter mb-4 block"
                  id={`service-id-${srv.id}`}
                >
                  // 0{srv.id}
                </span>

                {/* Header text */}
                <h3 
                  className="font-display font-black text-2xl text-white mb-4 uppercase"
                  id={`service-title-text-${srv.id}`}
                >
                  {srv.title}
                </h3>

                {/* Description */}
                <p 
                  className="font-sans font-normal text-sm leading-relaxed text-white/55 mb-6"
                  id={`service-body-${srv.id}`}
                >
                  {srv.description}
                </p>
              </div>

              {/* Tag Metrics */}
              <div 
                className="flex flex-wrap gap-2 pt-4 border-t border-white/5 mt-auto"
                id={`service-tags-${srv.id}`}
              >
                {srv.tags.map((tag, tagIdx) => (
                  <span
                    key={tagIdx}
                    className="font-mono text-[9px] tracking-[0.15em] text-white/40 uppercase"
                    id={`service-tag-${srv.id}-${tagIdx}`}
                  >
                    [ {tag} ]
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* PSYCHOLOGICAL FILTER BOX (Scope Restriction Guard - Refactored to borderless inline) */}
        <div 
          className="w-full border-t border-b border-white/10 py-16 text-left relative overflow-hidden"
          id="psychological-filter-box"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            <div className="lg:col-span-8">
              {/* Title Mark */}
              <div className="flex items-center gap-3 mb-4">
                <ShieldAlert className="w-5 h-5 text-white animate-pulse" id="shield-alert-icon" />
                <h3 
                  className="font-display font-black text-xl text-white uppercase tracking-wider"
                  id="filter-title"
                >
                  Operational Scope Limitations
                </h3>
              </div>

              {/* Paragraph Description */}
              <p 
                className="font-sans font-light text-sm md:text-base text-white/60 leading-relaxed max-w-3xl"
                id="filter-paragraph"
              >
                Creative Studios operates strictly within institutional, corporate, B2B, and luxury market jurisdictions. We function exclusively on professional enterprise level service metrics. Do not contact the agency for consumer assignments.
              </p>
            </div>

            {/* Restriction Array */}
            <div 
              className="lg:col-span-4 flex flex-col gap-2.5"
              id="restriction-array"
            >
              {[
                "NO VIDEO PRODUCTION",
                "NO WEDDINGS",
                "NO CONSUMER RETAIL",
                "NO FAMILY PORTRAITS"
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="font-mono text-xs tracking-[0.2em] text-white/50"
                  id={`restriction-tag-${idx}`}
                >
                  → [ {item} ]
                </div>
              ))}
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
