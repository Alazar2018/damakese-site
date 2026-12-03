import { values } from "@/lib/content";

export function AboutValues({
  eyebrow = "How we behave",
  title = "Five ways the day is kept.",
  tone = "light",
}: {
  eyebrow?: string;
  title?: string;
  tone?: "light" | "green";
}) {
  const green = tone === "green";
  return (
    <section className={green ? "on-green bg-green text-ivory" : "bg-white text-green"}>
      <div className="mx-auto grid max-w-[90rem] gap-10 px-5 py-16 md:px-12 md:py-24 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <p className="eyebrow">{eyebrow}</p>
          <h2 className={`display mt-4 max-w-xs text-3xl md:text-6xl ${green ? "text-ivory" : "text-green"}`}>{title}</h2>
          <span className="rule mt-8" />
        </div>
        <ol className="lg:col-span-8">
          {values.map((value) => (
            <li key={value.index} className={`group border-t last:border-b ${green ? "border-ivory/20" : "border-green/15"}`}>
              <div className={`grid grid-cols-[3.25rem_1fr] gap-4 py-7 transition duration-200 md:grid-cols-[4.5rem_1fr] md:px-5 ${green ? "group-hover:bg-ivory/10" : "group-hover:bg-ivory"}`}>
                <span className={`display text-2xl md:text-3xl ${green ? "text-ivory" : "text-green"}`}>{value.index}</span>
                <div>
                  <h3 className={`display text-xl transition-transform duration-200 group-hover:translate-x-1 md:text-4xl ${green ? "text-ivory" : "text-green"}`}>{value.title}</h3>
                  <p className={`mt-3 max-w-xl text-base leading-relaxed md:text-lg ${green ? "text-ivory/80" : "text-ink/80"}`}>{value.body}</p>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
