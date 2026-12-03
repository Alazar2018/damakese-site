import { values } from "@/lib/content";

export function AboutValues({
  eyebrow = "How we behave",
  title = "Five ways the day is kept.",
}: {
  eyebrow?: string;
  title?: string;
}) {
  return (
    <section className="bg-sand text-green">
      <div className="mx-auto grid max-w-[90rem] gap-10 px-5 py-16 md:px-12 md:py-24 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <p className="eyebrow">{eyebrow}</p>
          <h2 className="display mt-4 max-w-xs text-3xl text-green md:text-6xl">{title}</h2>
          <span className="rule mt-8" />
        </div>
        <ol className="lg:col-span-8">
          {values.map((value) => (
            <li key={value.index} className="group border-t border-green/15 last:border-b">
              <div className="grid grid-cols-[3.25rem_1fr] gap-4 py-7 transition duration-200 group-hover:bg-ivory md:grid-cols-[4.5rem_1fr] md:px-5">
                <span className="display text-2xl text-green md:text-3xl">{value.index}</span>
                <div>
                  <h3 className="display text-xl text-green transition-transform duration-200 group-hover:translate-x-1 md:text-4xl">{value.title}</h3>
                  <p className="mt-3 max-w-xl text-base leading-relaxed text-ink/80 md:text-lg">{value.body}</p>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
