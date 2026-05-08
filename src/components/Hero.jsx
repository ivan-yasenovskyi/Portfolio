import { data } from "../data";
import WordRing from "./WordRing";

const Hero = () => (
  <section className="relative min-h-[calc(100vh-4rem)] flex items-center overflow-hidden py-20">
    <WordRing />

    <div className="relative z-10 w-full max-w-[1200px] mx-auto px-8">
      <div className="grid grid-cols-1 md:grid-cols-[1.4fr_1fr] gap-16 items-center">
        <div>
          <p
            className="font-mono text-[13px] text-accent inline-flex items-center gap-2.5
                        before:content-[''] before:w-6 before:h-px before:bg-accent"
          >
            Frontend Developer · Łódź, PL
          </p>

          <h1
            className="mt-6 font-semibold text-[clamp(48px,7vw,88px)]
                         leading-[0.98] tracking-[-0.035em]"
          >
            I build
            <br />
            <span className="text-accent italic font-medium">
              clean &amp; fast
            </span>
            <br />
            web experiences
            <span
              className="inline-block w-[0.5em] h-[0.85em] bg-accent ml-1
                             align-[-0.05em] animate-blink"
            />
          </h1>

          <p className="mt-10 font-mono text-[15px] text-ink-dim max-w-[520px]">
            <span className="text-accent">&gt;</span> 2nd-year CS student at the
            University of Łódź.
            <br />
            <span className="text-accent">&gt;</span> obsessed with{" "}
            <span className="text-ink">interfaces</span>,{" "}
            <span className="text-ink">type</span>, and{" "}
            <span className="text-ink">motion</span>.
          </p>

          <div className="mt-10 flex gap-4 flex-wrap">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-md
                          bg-accent text-bg font-mono text-sm font-semibold
                          transition-all duration-200
                          hover:-translate-y-0.5
                          hover:shadow-[0_0_0_4px_rgba(163,230,53,0.35),0_0_24px_rgba(163,230,53,0.35)]"
            >
              View my work →
            </a>
            <a
              href={`mailto:${data.email}`}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-md
                          border border-line-2 text-ink font-mono text-sm
                          transition-colors duration-200
                          hover:border-accent hover:text-accent"
            >
              Get in touch →
            </a>
          </div>
        </div>

        <MetaPanel />
      </div>
    </div>
  </section>
);

const MetaPanel = () => (
  <div className="border border-line bg-bg-2/60 backdrop-blur-sm rounded-md p-6 font-mono text-[13px]">
    <div
      className="flex items-center gap-2 text-ink-mute pb-3 mb-4
                    border-b border-dashed border-line-2 text-[11px] uppercase tracking-widest"
    >
      <span className="w-2 h-2 rounded-full bg-[#c44]" />
      <span className="w-2 h-2 rounded-full bg-[#c84]" />
      <span className="w-2 h-2 rounded-full bg-accent" />
      <span className="ml-2">~/ivan/about.json</span>
    </div>
    <Row k="name" v={data.name} />
    <Row k="role" v="Frontend Dev" />
    <Row k="location" v={data.location} />
    <Row k="stack" v="React · Tailwind" accent />
    <Row k="status" v="// open to work" accent />
    <Row k="timezone" v="UTC+1" />
  </div>
);

const Row = ({ k, v, accent }) => (
  <div className="flex justify-between py-2.5 border-b border-line last:border-0">
    <span className="text-ink-mute">{k}</span>
    <span className={accent ? "text-accent" : "text-ink"}>{v}</span>
  </div>
);

export default Hero;
