import React from "react";
import { TIMELINE_NODES } from "../data";

export default function ProtocolTimeline() {
  return (
    <section 
      id="process"
      className="w-full py-24 lg:py-32 border-b border-white/10 bg-black"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-16 flex flex-col lg:flex-row gap-16 lg:gap-24">
        {/* Column 1: Context Frame */}
        <div className="flex flex-col justify-between lg:w-2/5 gap-12" id="timeline-context-col">
          <div>
            <span 
              className="font-mono font-normal text-[10px] tracking-[0.3em] text-white/30 block mb-2"
              id="timeline-eyebrow"
            >
              OPERATIONAL DISCIPLINE //
            </span>
            <h2 
              className="font-display font-black text-4xl md:text-5xl lg:text-6xl tracking-tighter text-white mb-4 uppercase"
              id="timeline-title"
            >
              Protocol <br />
              Timeline.
            </h2>
            <p 
              className="font-sans font-normal text-sm md:text-base text-white/50 leading-relaxed max-w-sm"
              id="timeline-subtext"
            >
              How we engineer certainty before, during, and after your summit deployment.
            </p>
          </div>

          {/* SLA Graphic Box - refactored to borderless line-based callout */}
          <div 
            className="border-t border-b border-white/10 py-8 flex flex-col justify-center"
            id="sla-graphic-box"
          >
            <span 
              className="font-mono font-normal text-[10px] tracking-[0.3em] text-white/30 uppercase block mb-2"
              id="sla-box-title"
            >
              AGENCY GUARANTEE //
            </span>
            <div 
              className="font-display font-black text-3xl md:text-4xl tracking-tighter text-white mb-2"
              id="sla-box-metric"
            >
              48-HOUR SLA
            </div>
            <span 
              className="font-mono font-normal text-[10px] tracking-[0.2em] text-white/40 uppercase"
              id="sla-box-subtext"
            >
              ZERO-FRICTION HANDOFF PROTOCOL ENFORCED.
            </span>
          </div>
        </div>

        {/* Columns 2 & 3: Linear Track Map */}
        <div 
          className="flex-grow flex flex-col gap-10 pl-0 lg:pl-12 lg:border-l lg:border-white/10"
          id="timeline-track-col"
        >
          {TIMELINE_NODES.map((node, index) => (
            <div
              key={index}
              className="relative pl-6 border-l border-white/20 pb-4"
              id={`timeline-node-${index}`}
            >
              {/* Step Dot (Sharp square dot matching the monospace style) */}
              <div 
                className="absolute -left-[5px] top-1.5 w-2.5 h-2.5 bg-white rounded-none"
                id={`timeline-dot-${index}`}
              />
              
              {/* Phase Meta label */}
              <span 
                className="font-mono font-normal text-[10px] tracking-[0.2em] text-white/50 block mb-1"
                id={`timeline-meta-${index}`}
              >
                {node.timeOffset} // {node.phaseName}
              </span>

              {/* Phase Title */}
              <h3 
                className="font-display font-bold text-xl text-white mb-2"
                id={`timeline-title-text-${index}`}
              >
                {node.title}
              </h3>

              {/* Phase Detail */}
              <p 
                className="font-sans font-light text-sm text-white/50 leading-relaxed"
                id={`timeline-detail-${index}`}
              >
                {node.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
