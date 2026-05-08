import { useEffect, useRef } from "react";

const WordRing = () => {
  const ref = useRef(null);

  useEffect(() => {
    const onMove = (e) => {
      if (!ref.current) return;
      const x = (e.clientX / innerWidth - 0.5) * 20;
      const y = (e.clientY / innerHeight - 0.5) * 20;
      ref.current.style.translate = `${x}px ${y}px`;
    };
    addEventListener("mousemove", onMove);
    return () => removeEventListener("mousemove", onMove);
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="absolute right-90  translate-x-1/2 top-50 -translate-y-1/2
                 w-[720px] h-[720px] pointer-events-none z-0
                 hidden md:block"
    >
      {/* Внешнее кольцо */}
      <Ring
        path="M 360,360 m -340,0 a 340,340 0 1,1 680,0 a 340,340 0 1,1 -680,0"
        id="c1"
        duration={40}
      >
        FRONTEND • <tspan fill="#a3e635">REACT</tspan> • DESIGN • TYPESCRIPT •{" "}
        <tspan fill="#a3e635">UI</tspan> • TAILWIND • MOTION •{" "}
        <tspan fill="#a3e635">CRAFT</tspan> • PERFORMANCE • ACCESSIBILITY •
      </Ring>

      {/* Среднее кольцо */}
      <Ring
        path="M 360,360 m -260,0 a 260,260 0 1,1 520,0 a 260,260 0 1,1 -520,0"
        id="c2"
        duration={60}
        reverse
        className="opacity-80"
      >
        BUILD → SHIP → ITERATE → BUILD → SHIP → ITERATE → BUILD → SHIP → ITERATE
        →
      </Ring>

      {/* Внутреннее кольцо */}
      <Ring
        path="M 360,360 m -180,0 a 180,180 0 1,1 360,0 a 180,180 0 1,1 -360,0"
        id="c3"
        duration={90}
        className="opacity-70"
      >
        01 · 02 · 03 · 04 · 05 · 06 · 07 · 08 · 09 · 10 · 11 · 12 · 13 ·
      </Ring>

      {/* Центральная точка */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
                   w-3 h-3 bg-accent rounded-full
                   shadow-[0_0_24px_rgba(163,230,53,0.5),0_0_60px_rgba(163,230,53,0.5)]"
      />
    </div>
  );
};

const Ring = ({ path, id, duration, reverse, children, className = "" }) => (
  <div
    className={`absolute inset-0 ${className}`}
    style={{
      animation: `spin ${duration}s linear infinite ${reverse ? "reverse" : ""}`,
    }}
  >
    <svg viewBox="0 0 720 720" className="w-full h-full overflow-visible">
      <defs>
        <path id={id} d={path} />
      </defs>
      <text
        fontFamily="IBM Plex Mono, monospace"
        fontSize="18"
        fill="#55555c"
        letterSpacing="3"
      >
        <textPath href={`#${id}`} startOffset="0%">
          {children}
        </textPath>
      </text>
    </svg>
  </div>
);

export default WordRing;
