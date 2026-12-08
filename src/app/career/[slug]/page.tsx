import type { Metadata } from "next";
import Link from "next/link";
import { CareerApply } from "@/components/career-apply";
import { CareerShelfPage } from "@/components/career-shelf";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { roles } from "@/lib/content";

type Params = { slug: string };

export const instant = false;

export function generateStaticParams() {
  return roles.map((role) => ({ slug: role.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const role = roles.find((item) => item.slug === slug);
  if (!role) return { title: "Career" };
  return {
    title: role.title,
    description: role.line,
    alternates: { canonical: `/career/${role.slug}` },
  };
}

export default async function CareerRolePage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const role = roles.find((item) => item.slug === slug);
  if (!role) return <CareerShelfPage slug={slug} />;

  return (
    <>
      <SiteHeader />
      <main id="content" className="bg-ivory">
        <header className="bg-white text-green">
          <div className="mx-auto max-w-[90rem] px-5 pt-32 pb-12 md:px-12 md:pt-40">
            <p className="eyebrow">{role.desk}</p>
            <h1 className="display mt-4 max-w-4xl text-4xl md:text-7xl">{role.title}</h1>
            <span className="rule mt-6" />
            <p className="mt-4 text-lg">{role.type}</p>
          </div>
        </header>
        <article className="mx-auto grid max-w-[90rem] gap-12 px-5 py-16 md:px-12 md:py-20 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Link href="/career" className="ui text-sm font-medium text-forest underline decoration-lime decoration-2 underline-offset-4">
              All roles
            </Link>
            <span className="rule mt-8" />
            <p className="mt-6 max-w-[var(--measure)] text-xl">{role.summary}</p>
            <h2 className="display mt-10 text-2xl text-green">What the seat asks</h2>
            <ul className="mt-4 max-w-[var(--measure)]">
              {role.asks.map((ask, index) => (
                <li key={ask} className="flex gap-4 border-t border-green/15 py-4">
                  <span className="ui w-8 shrink-0 text-xs tracking-[0.16em] text-forest">{`0${index + 1}`}</span>
                  <span className="text-lg">{ask}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-5">
            <p className="eyebrow">Write to us</p>
            <h2 className="display mt-3 text-3xl text-green">Send a note for this seat.</h2>
            <div className="mt-8">
              <CareerApply role={role.title} />
            </div>
          </div>
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
