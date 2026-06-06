import React from "react";

interface MatricesBandProps {
  stats: Array<{ id: number; value: string; label: string }>;
}

export default function MatricesBand({ stats }: MatricesBandProps) {
  return (
    <section 
      id="performance-matrices"
      className="w-full grid grid-cols-2 lg:grid-cols-4 border-t border-b border-white/10 bg-black"
    >
      {stats.map((node, index) => (
        <div
          key={node.id || index}
          className="border-r border-b lg:border-b-0 border-white/10 last:border-r-0 py-12 px-8 flex flex-col justify-center"
          id={`matrix-node-${index}`}
        >
          <div 
            className="font-display font-black text-4xl md:text-5xl tracking-tighter text-white"
            id={`matrix-value-${index}`}
          >
            {node.value}
          </div>
          <div 
            className="font-mono font-normal text-[10px] tracking-[0.2em] leading-relaxed text-white/40 mt-3 uppercase"
            id={`matrix-label-${index}`}
          >
            {node.label}
          </div>
        </div>
      ))}
    </section>
  );
}
