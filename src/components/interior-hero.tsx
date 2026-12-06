import Link from "next/link";

export function InteriorHero({
  crumb,
  title,
  line,
  image,
  imageAlt,
  variant = "plain",
}: {
  crumb: string;
  title: string;
  line: string;
  image?: string;
  imageAlt?: string;
  variant?: "plain" | "split" | "still";
}) {
  const crumbRow = (
    <p className={`ui text-[13px] font-semibold tracking-[0.16em] uppercase ${variant === "still" ? "text-ivory/80" : "text-forest"}`}>
      <Link href="/" className={variant === "still" ? "text-ivory hover:text-lime" : "text-forest hover:text-green"}>
        Home
      </Link>
      <span aria-hidden className={`mx-3 inline-block h-1.5 w-1.5 ${variant === "still" ? "bg-ivory" : "bg-lime"}`} />
      <span className={variant === "still" ? "text-ivory" : "text-green"}>{crumb}</span>
    </p>
  );

  if (variant === "still" && image) {
    return (
      <header className="on-green relative isolate min-h-[52vh] overflow-hidden bg-green text-ivory md:min-h-[70vh]">
        <img src={image} alt={imageAlt ?? ""} className="absolute inset-0 h-full w-full object-cover" />
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            background: "linear-gradient(0deg, rgba(18,52,29,0.85) 0%, rgba(18,52,29,0.4) 28%, transparent 45%)",
          }}
        />
        <div className="relative mx-auto flex min-h-[52vh] max-w-[90rem] flex-col justify-end px-5 pt-24 pb-10 md:min-h-[70vh] md:px-12 md:pt-36 md:pb-20">
          {crumbRow}
          <h1 className="mt-4 max-w-[12ch] font-[family-name:var(--font-montserrat)] text-[clamp(2.35rem,8vw,7rem)] leading-[0.92] font-semibold tracking-[-0.012em] text-ivory md:mt-5">
            {title}
          </h1>
          <p className="mt-3 max-w-md text-base text-ivory md:mt-5 md:text-lg">{line}</p>
        </div>
      </header>
    );
  }

  if (variant === "split" && image) {
    return (
      <header className="bg-white text-green">
        <div className="mx-auto grid max-w-[90rem] items-center gap-8 px-5 pt-24 pb-12 md:grid-cols-2 md:gap-10 md:px-12 md:pt-40 md:pb-20">
          <div>
            {crumbRow}
            <h1 className="display mt-4 max-w-[10ch] text-5xl md:mt-5 md:text-8xl">{title}</h1>
            <span className="rule mt-5 md:mt-6" />
            <p className="mt-4 max-w-md text-base leading-relaxed md:mt-6 md:text-lg">{line}</p>
            <Link href="/inquire" className="btn btn-solid mt-6 md:mt-8">
              Let&apos;s talk
            </Link>
          </div>
          <span className="frame frame-arch">
            <img src={image} alt={imageAlt ?? ""} className="aspect-[3/4] w-full object-cover sm:aspect-[4/5]" />
          </span>
        </div>
      </header>
    );
  }

  return (
    <header className="bg-white text-green">
      <div className="mx-auto max-w-[90rem] px-5 pt-24 pb-8 md:px-12 md:pt-40 md:pb-14">
        {crumbRow}
        <h1 className="display mt-4 max-w-[12ch] text-5xl md:mt-5 md:text-8xl">{title}</h1>
        <span className="rule mt-5 md:mt-6" />
        <p className="mt-4 max-w-xl text-base leading-relaxed md:mt-6 md:text-lg">{line}</p>
      </div>
    </header>
  );
}
