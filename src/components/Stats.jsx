import { data } from "../data";

const borderRight = ["border-r", "md:border-r", "border-r", ""];
const borderBottom = ["border-b md:border-b-0", "border-b md:border-b-0", "", ""];

const Stats = () => (
  <section className="border-y border-line">
    <div className="max-w-300 mx-auto">
      <div className="grid grid-cols-2 md:grid-cols-4">
        {data.stats.map((s, i) => (
          <div
            key={s.label}
            className={`px-8 py-10 flex flex-col gap-2 border-line
                       hover:bg-bg-2 transition-colors duration-200
                       ${borderRight[i]} ${borderBottom[i]}`}
          >
            <span
              className={`font-semibold text-5xl tracking-tight
                          ${s.accent ? "text-accent" : "text-ink"}`}
            >
              {s.value}
            </span>
            <span className="font-mono text-[11px] text-ink-mute uppercase tracking-widest">
              {s.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Stats;
