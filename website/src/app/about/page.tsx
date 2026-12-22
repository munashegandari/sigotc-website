/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import Link from "next/link";
import { company, team, values } from "@/content/site";

export const metadata: Metadata = { title: "About us", description: "SIGOTC Industrial Zambia Limited: Sigma Enterprises’ local arm in Zambia, with OTC International’s trading and procurement experience." };

export default function About() {
  return (
    <main id="top">
      <div className="hero">
        <img src="/stills/wide-pit.webp" alt="" fetchPriority="high" />
        <div className="wrap"><Link className="back label" href="/#about"><svg><use href="#i-arrow" /></svg>Back to home</Link><h1>About us</h1></div>
      </div>
      <div className="wrap section reading" id="content">
        <aside><div className="facts">
          <p className="label">The group</p>
          <dl className="lines small-lines">
            <dt>Sigma Enterprises</dt><dd>Established 1984, Sittingbourne, Kent, United Kingdom</dd>
            <dt>OTC International</dt><dd>International trading and procurement</dd>
            <dt>{company.short}</dt><dd>{company.address.join(", ")}</dd>
          </dl>
        </div></aside>
        <div className="story" id="story">
          <p className="standfirst">{company.name} is a local arm of Sigma Enterprises in Zambia. It combines Sigma’s industrial supply expertise, OTC International’s established trading and procurement capabilities, and Zambian entrepreneurship and regional expertise to provide reliable, cost-effective spares procurement for Zambian mining and industry.</p>
          <p>From 14129 Kafue Road in Lusaka, we support local sourcing enquiries, coordinate delivery and follow up on orders. Our customers can draw on decades of procurement and trading experience across the group.</p>
          <h2>Vision</h2>
          <p>To be Zambia’s preferred and most reliable industrial spares procurement partner, helping clients maintain operational continuity and efficiency through innovative supply chain solutions.</p>
          <h2>Mission</h2>
          <p>To provide Zambian industries with timely, cost-effective and high-quality industrial spares from trusted manufacturers worldwide. We build long-term partnerships through integrity, professionalism and commitment to our clients’ success.</p>
          <h2>Core values</h2>
          <dl className="values-list">{values.map((v) => (<div key={v.h}><dt>{v.h}</dt><dd>{v.p}</dd></div>))}</dl>
        </div>
      </div>
      <section className="team-band" aria-labelledby="team-title">
        <div className="wrap section">
          <h2 id="team-title">The team</h2>
          <div className="team">
            {team.map((m) => (
              <article key={m.name}><h3>{m.name}</h3><p className="label">{m.role}</p>{m.bio.map((b) => <p key={b}>{b}</p>)}</article>
            ))}
            <article><h3>Other team members</h3><p className="label">Across the group</p><p>Through Sigma Enterprises and OTC International, {company.name} draws on experienced engineers, procurement specialists and logistics experts. Specialist engineers and technicians are available to provide technical advice and support as required.</p></article>
          </div>
        </div>
      </section>
      <Link className="next" href="/#contact"><div className="wrap"><span className="label">Talk to us</span><strong>Your local link to global industry</strong><svg><use href="#i-arrow" /></svg></div></Link>
    </main>
  );
}
