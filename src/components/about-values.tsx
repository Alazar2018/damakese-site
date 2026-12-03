import { BrandMark, valueMarks } from "@/components/brand-marks";
import { values } from "@/lib/content";

export function AboutValues() {
  return (
    <section className="bg-white">
      <div className="mx-auto flex max-w-[90rem] flex-col gap-12 px-5 py-16 md:px-12 md:py-24">
        <div className="flex max-w-2xl flex-col gap-3">
          <p className="eyebrow">How we behave</p>
          <h2 className="display text-4xl text-green md:text-5xl">Five ways the day is kept.</h2>
        </div>
        <ul className="grid list-none gap-6 md:grid-cols-2">
          {values.map((value, index) => (
            <li key={value.index} className="fade-up h-full" style={{ animationDelay: `${index * 80}ms` }}>
              <article className="flex h-full flex-col gap-3 rounded-[1.15rem] bg-sand p-6 text-green shadow-[0_8px_24px_rgba(18,52,29,0.06)]">
                <BrandMark d={valueMarks[index]} delay={index * 120} />
                <h3 className="display text-2xl text-green">{value.title}</h3>
                <p className="max-w-[var(--measure)] text-base leading-relaxed">{value.body}</p>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
