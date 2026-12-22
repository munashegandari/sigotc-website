import type { Metadata } from "next";
import Link from "next/link";
import BrandSearch from "@/components/BrandSearch";
import brands from "@/data/brands.json";

export const metadata: Metadata = { title: "Brands we source", description: `Search ${brands.length.toLocaleString("en-GB")} manufacturers SIGOTC Industrial sources for Zambian mining and industry.` };

export default function Brands() {
  const groups = new Map<string, string[]>();
  for (const b of brands) { const c = /[a-z]/i.test(b[0]) ? b[0].toUpperCase() : "0–9"; groups.set(c, [...(groups.get(c) ?? []), b]); }
  return (
    <main id="top">
      <div className="wrap section brands-page" id="content">
        <Link className="back label dark" href="/#products"><svg><use href="#i-arrow" /></svg>Back to products</Link>
        <h1>Brands we source</h1>
        <p className="standfirst">{brands.length.toLocaleString("en-GB")} manufacturers, from 3M to ZONE SUN. Can’t find your brand or product? Just ask us.</p>
        <BrandSearch total={brands.length} />
        <nav className="letters" aria-label="Jump to letter">
          {[...groups.keys()].map((c) => <a key={c} href={`#letter-${c}`}>{c}</a>)}
        </nav>
        <div className="brand-groups">
          {[...groups.entries()].map(([c, list]) => (
            <section key={c} id={`letter-${c}`} data-letter>
              <h2>{c}</h2>
              <ul>{list.map((b) => <li key={b}>{b}</li>)}</ul>
            </section>
          ))}
        </div>
        <p className="fine">Trademarks belong to their owners. A brand on this list is one we can source; it does not mean we are its appointed distributor.</p>
      </div>
      <a className="next" href="mailto:sales@sigotc-industrial.co.zm"><div className="wrap"><span className="label">Not on the list?</span><strong>Email us the part number</strong><svg><use href="#i-arrow" /></svg></div></a>
    </main>
  );
}
