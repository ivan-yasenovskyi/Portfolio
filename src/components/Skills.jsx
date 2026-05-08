import React from "react";
import { data } from "../data";
import SectionHead from "./SectionHead";

const Skills = () => (
  <section id="skills">
    <SectionHead num="02" title="Stack" />
    <div
      className="grid grid-cols-1 md:grid-cols-3 gap-px
                    border border-line rounded-md overflow-hidden bg-line"
    >
      {data.skills.map((s, i) => (
        <div
          key={s.name}
          style={{ "--lvl": s.level }}
          className="bg-bg-2 p-7 transition-colors duration-200 hover:bg-accent/5 group"
        >
          <div className="flex justify-between items-center mb-3.5">
            <span
              className="font-semibold text-lg tracking-tight
                             group-hover:text-accent transition-colors"
            >
              {s.name}
            </span>
            <span className="font-mono text-[11px] text-ink-mute">
              {String(i + 1).padStart(2, "0")}
            </span>
          </div>

          {/* Прогресс-бар */}
          <div className="h-0.5 bg-line-2 rounded-sm overflow-hidden">
            <span
              className="block h-full bg-accent origin-left
                         shadow-[0_0_8px_rgba(163,230,53,0.35)]
                         scale-x-[var(--lvl)]
                         transition-transform duration-700"
            />
          </div>

          <div className="flex justify-between mt-2.5 font-mono text-[11px] text-ink-mute">
            <span>// {s.cat}</span>
            <span>{Math.round(s.level * 100)}%</span>
          </div>
        </div>
      ))}
    </div>
  </section>
);

export default Skills;
