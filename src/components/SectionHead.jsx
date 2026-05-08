import React from "react";

const SectionHead = ({ num, title }) => (
  <div className="flex items-baseline gap-4 mb-14 pt-32">
    <span className="font-mono text-sm text-accent">{num}.</span>
    <h2
      className="font-semibold text-[clamp(32px,4vw,48px)]
                   tracking-[-0.025em]"
    >
      {title}
    </h2>
    <span className="flex-1 h-px bg-line ml-4" />
  </div>
);

export default SectionHead;
