import React from "react";
import { data } from "../data";

const Footer = () => (
  <footer
    id="contact"
    className="mt-32 pt-12 pb-8 border-t border-line
               font-mono text-xs text-ink-mute"
  >
    <div className="flex justify-between flex-wrap gap-4">
      <span>© 2026 {data.name} · built with React + Tailwind</span>

      <div className="flex gap-6">
        <a
          href={data.github}
          target="_blank"
          rel="noreferrer"
          className="text-ink-dim hover:text-accent transition-colors duration-200"
        >
          github↗
        </a>

        <a
          href={data.linkedin}
          target="_blank"
          rel="noreferrer"
          className="text-ink-dim hover:text-accent transition-colors duration-200"
        >
          linkedin↗
        </a>

        <a
          href={`mailto:${data.email}`}
          className="text-ink-dim hover:text-accent transition-colors duration-200"
        >
          email↗
        </a>
      </div>
    </div>
  </footer>
);

export default Footer;
