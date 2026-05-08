import React from "react";

const links = [
  { href: "#about", label: "about" },
  { href: "#skills", label: "stack" },
  { href: "#projects", label: "projects" },
  { href: "#education", label: "education" },
  { href: "#contact", label: "contact" },
];

const Navbar = () => {
  return (
  <nav className="sticky top-0 z-50 backdrop-blur-md bg-bg/70 border-b border-line">
    <div className="max-w-[1200px] mx-auto px-8">
      <div className="flex items-center h-16 gap-8">
        <a href="#" className="flex items-center gap-2.5 font-mono text-[13px]">
          <span className="w-2.5 h-2.5 bg-accent rounded-full shadow-[0_0_10px_rgba(163,230,53,0.5)] animate-pulse" />
          <span>
            <b className="font-sans font-semibold">ivan</b>
            <span className="text-ink-mute">.dev</span>
          </span>
        </a>

        <ul className="flex gap-7 ml-auto">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="font-mono text-[13px] text-ink-dim hover:text-accent transition-colors duration-200 before:content-['//_'] before:text-ink-mute"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="font-mono text-xs text-ink-dim flex items-center gap-2 px-3 py-1.5 border border-line-2 rounded-full">
          <span className="w-1.5 h-1.5 bg-accent rounded-full shadow-[0_0_8px_rgba(163,230,53,0.5)]" />
          Open to internships
        </div>
      </div>
    </div>
  </nav>
  );
};

export default Navbar;
