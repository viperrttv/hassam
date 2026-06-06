import React from "react";

interface AboutAgencyProps {
  agency: {
    founderName: string;
    founderTitle: string;
    founderBio: string;
    founderImageUrl: string;
    paragraph1?: string;
    paragraph2?: string;
    metrics: Array<{ key: string; val: string }>;
  };
}

export default function AboutAgency({ agency }: AboutAgencyProps) {
  return (
    <section 
      id="about"
      className="w-full py-24 lg:py-32 border-b border-white/10 bg-black"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-16 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
        
        {/* Column Left: High-Fidelity Founder Image Visual */}
        <div className="lg:col-span-5 h-[350px] sm:h-[450px] lg:h-auto min-h-[400px] relative overflow-hidden bg-neutral-900 border border-white/5">
          <img 
            src={agency.founderImageUrl} 
            alt={`${agency.founderName} - ${agency.founderTitle}`} 
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700 ease-in-out cursor-pointer select-none"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent pointer-events-none" />
          <div className="absolute bottom-6 left-6 font-mono text-[10px] tracking-[0.25em] text-white/60">
            {agency.founderTitle} // HONG KONG
          </div>
        </div>

        {/* Column Right: Agency Narrative & Founder Execution Matrix */}
        <div className="lg:col-span-7 flex flex-col justify-between gap-10">
          
          {/* Section Headers and Bio Context */}
          <div className="flex flex-col gap-8">
            <div>
              <span 
                className="font-mono font-normal text-[10px] tracking-[0.3em] text-white/30 block mb-2"
                id="about-eyebrow"
              >
                THE MACHINE ARCHITECTURE //
              </span>
              <h2 
                className="font-display font-black text-4xl md:text-5xl tracking-tighter text-white"
                id="about-title"
              >
                The Agency.
              </h2>
            </div>

            <div className="flex flex-col gap-4 text-white/70 font-sans font-light text-sm md:text-base leading-relaxed">
              <p id="about-paragraph-1">
                {agency.paragraph1 || "Creative Studios functions at the absolute intersection of systematic automation and institutional media execution. Headquartered in Hong Kong and expanding operational footprints across Macau and the Greater Bay Area, we replace standard freelancing volatility with corporate precision."}
              </p>
              <p id="about-paragraph-2">
                {agency.paragraph2 || "By isolating our delivery framework from consumer-level market clutter, we maintain an agile, dedicated pipeline capable of extracting critical assets in fast-paced international summits."}
              </p>
            </div>

            {/* Founder Profile Details Injected Inline */}
            <div className="border-t border-white/10 pt-8 mt-4">
              <div className="mb-4">
                <h3 
                  className="font-display font-medium text-2xl text-white mb-1"
                  id="founder-name"
                >
                  {agency.founderName}
                </h3>
                <span 
                  className="font-mono font-normal text-[10px] tracking-[0.2em] text-white/40 block"
                  id="founder-title"
                >
                  {agency.founderTitle}
                </span>
              </div>

              <p 
                className="font-sans font-light text-sm text-white/60 leading-relaxed max-w-xl whitespace-pre-line"
                id="founder-bio"
              >
                {agency.founderBio}
              </p>
            </div>
          </div>

          {/* Operational Metrics Subgrid */}
          <div 
            className="grid grid-cols-1 sm:grid-cols-3 border-t border-white/10 pt-8 gap-6"
            id="founder-subgrid"
          >
            {agency.metrics.map((metric, idx) => (
              <div key={idx} id={`subgrid-block-${idx + 1}`}>
                <span 
                  className="font-display font-black text-lg md:text-xl text-white tracking-tight block uppercase"
                  id={`block-${idx + 1}-metric`}
                >
                  {metric.val}
                </span>
                <span 
                  className="font-mono text-[9px] tracking-[0.15em] text-white/40 mt-1.5 block uppercase"
                  id={`block-${idx + 1}-tag`}
                >
                  {metric.key}
                </span>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
