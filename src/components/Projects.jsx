import React from "react";
import { data } from "../data";
import SectionHead from "./SectionHead";

const Projects = () => (
  <section id="projects">
    <SectionHead num="03" title="Projects" />

    <div
      className="grid grid-cols-1 md:grid-cols-3 gap-px
                 border border-line rounded-md overflow-hidden bg-line"
    >
      {data.projects.map((p, i) => (
        <a
          key={p.name}
          href={p.link}
          target="_blank"
          rel="noreferrer"
          className="bg-bg-2 p-7 flex flex-col min-h-[280px] group
                     transition-colors duration-200 hover:bg-accent/5"
        >
          <div className="flex justify-between font-mono text-[11px] mb-5">
            <span className="text-accent">
              {String(i + 1).padStart(2, "0")}
            </span>

            <span className="text-ink-mute">{p.year}</span>
          </div>

          <h3
            className="text-[22px] font-semibold tracking-tight mb-3
                       group-hover:text-accent transition-colors"
          >
            {p.name}
          </h3>

          <p className="text-sm leading-relaxed text-ink-dim flex-1 mb-5">
            {p.blurb}
          </p>

          <div className="flex flex-wrap gap-1.5 mb-4">
            {p.stack.map((s) => (
              <span
                key={s}
                className="font-mono text-[11px] text-ink-dim
                           border border-line-2 px-2 py-0.5 rounded-sm"
              >
                {s}
              </span>
            ))}
          </div>

          <div
            className="font-mono text-xs text-ink-mute
                       group-hover:text-accent transition-colors"
          >
            view live ↗
          </div>
        </a>
      ))}
    </div>
  </section>
);

export default Projects;
