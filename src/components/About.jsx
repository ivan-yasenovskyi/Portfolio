import React from "react";
import { data } from "../data";
import SectionHead from "./SectionHead";

const About = () => (
  <section id="about">
    <SectionHead num="01" title="About" />
    <div className="grid grid-cols-1 md:grid-cols-[1.5fr_1fr] gap-16">
      <div className="text-lg leading-relaxed text-ink-dim space-y-5">
        <p>
          I'm a{" "}
          <span className="text-ink">second-year Computer Science student</span>{" "}
          at the University of Łódź. I focus on building{" "}
          <span className="text-accent">
            interfaces that feel light, fast, and intentional
          </span>
          .
        </p>
        <p>
          My toolkit is{" "}
          <span className="text-ink">React, Tailwind, and JavaScript</span>. I
          care about accessibility, performance, and small details that make a
          product feel polished.
        </p>
        <p>
          Currently looking for an{" "}
          <span className="text-ink">internship or junior role</span> where I
          can contribute to real products and keep growing.
        </p>
      </div>

      <aside className="border border-line bg-bg-2 rounded-md p-7 font-mono">
        <h4 className="text-[11px] uppercase tracking-widest text-ink-mute mb-5">
          // quick.facts
        </h4>
        <ul>
          {data.facts.map((f) => (
            <li
              key={f.label}
              className="flex justify-between items-baseline py-3
                         border-b border-dashed border-line-2 last:border-0 text-[13px]"
            >
              <span className="text-ink-mute">{f.label}</span>
              <span className={f.accent ? "text-accent" : "text-ink"}>
                {f.value}
              </span>
            </li>
          ))}
        </ul>
      </aside>
    </div>
  </section>
);

export default About;
