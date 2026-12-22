/* eslint-disable @next/next/no-img-element -- renders are pre-sized stills */
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { stops } from "@/content/site";

export const dynamicParams = false;
export function generateStaticParams() { return stops.map((s) => ({ slug: s.slug })); }

export async function generateMetadata({ params }: PageProps<"/stops/[slug]">): Promise<Metadata> {
  const { slug } = await params; const s = stops.find((x) => x.slug === slug);
  return s ? { title: s.page.title, description: s.page.standfirst } : {};
}

export default async function StopPage({ params }: PageProps<"/stops/[slug]">) {
  const { slug } = await params;
  const i = stops.findIndex((x) => x.slug === slug); if (i < 0) notFound();
  const s = stops[i], next = stops[i + 1];
  return (
    <main id="top">
      <div className="hero">
        <img src={`/stills/close-${s.still}.webp`} alt="" fetchPriority="high" />
        <div className="wrap">
          <Link className="back label" href={`/#${s.id}`}><svg><use href="#i-arrow" /></svg>Back to the tour</Link>
          <h1>{s.page.title}</h1>
        </div>
      </div>
      <div className="wrap section reading" id="content">
        <aside>
          <Link href={`/#${s.id}`}>
            <img src={`/stills/${s.still}.webp`} width={1400} height={1100} alt={`Illustration: ${s.scene}`} />
            <span className="label">Tour stop {String(i + 1).padStart(2, "0")} <svg><use href="#i-arrow" /></svg></span>
          </Link>
        </aside>
        <div className="story" id="story">
          <p className="standfirst">{s.page.standfirst}</p>
          {s.page.sections.map((sec) => (
            <section key={sec.h}><h2>{sec.h}</h2>{sec.p.map((p) => <p key={p}>{p}</p>)}</section>
          ))}
          {s.slug === "manufacturers" && <p className="links"><Link className="button" href="/brands/" prefetch={false}>Search the brand list <svg><use href="#i-arrow" /></svg></Link></p>}
        </div>
      </div>
      {next ? (
        <Link className="next" href={`/stops/${next.slug}/`}><div className="wrap"><span className="label">Next stop</span><strong>{next.page.title}</strong><svg><use href="#i-arrow" /></svg></div></Link>
      ) : (
        <Link className="next" href="/#contact"><div className="wrap"><span className="label">Your turn</span><strong>Tell us the part you need</strong><svg><use href="#i-arrow" /></svg></div></Link>
      )}
    </main>
  );
}
