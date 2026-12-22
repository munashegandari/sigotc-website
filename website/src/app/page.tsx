/* eslint-disable @next/next/no-img-element -- the poster must match the 3D camera exactly; next/image would resize it */
import Link from "next/link";
import TourRuntime from "@/components/TourRuntime";
import { company, customers, divisions, products, stops, values } from "@/content/site";
import brands from "@/data/brands.json";

const Arrow = ({ className }: { className?: string }) => <svg className={className}><use href="#i-arrow" /></svg>;

export default function Home() {
  const first = stops[0];
  return (
    <main id="top">
      <section className="tour" aria-label="Follow one spare part">
        <div className="tour-view">
          <figure className="model">
            <div className="stage">
              <img src={`/stills/${first.still}.webp`} width={1400} height={1100} alt="Illustration of a manufacturer’s factory floor" fetchPriority="high" />
              <canvas id="scene" tabIndex={0} role="img" aria-label="3D model. Drag or use the arrow keys to turn it."></canvas>
              <canvas className="dust" aria-hidden="true"></canvas>
            </div>
            <figcaption>
              <span className="scene-name">{first.scene}</span>
              <span className="tools" role="group" aria-label="Model controls">
                <button className="layers" type="button" aria-pressed="false"><svg viewBox="0 0 24 24"><path d="m12 3 9 5-9 5-9-5ZM3 12.5l9 5 9-5M3 17l9 5 9-5" /></svg><span>See the layers</span></button>
                <button className="turn" type="button" aria-label="Turn the model" title="Turn"><svg viewBox="0 0 24 24"><path d="M20 12a8 8 0 1 1-2.5-5.8M20 3v4h-4" /></svg></button>
                <button className="reset" type="button" aria-label="Reset the view" title="Reset"><svg viewBox="0 0 24 24"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" /></svg></button>
                <button className="pause" type="button" aria-label="Pause animation"><svg viewBox="0 0 24 24"><path d="M8 5v14M16 5v14" /></svg></button>
              </span>
            </figcaption>
          </figure>
          <nav className="rail wrap" aria-label="Tour stops">
            {stops.map((s) => (
              <a key={s.id} href={`#${s.id}`} data-scene={s.scene} data-still={s.still}><svg><use href={`#${s.icon}`} /></svg><span>{s.rail}</span></a>
            ))}
          </nav>
        </div>

        <div className="opening wrap">
          <div>
            <p className="label">{company.name}</p>
            <h1><span>Your local link</span> <span>to global</span> <span>industry<b>.</b></span></h1>
            <p className="lead">Follow one spare part from the manufacturer to a mine in Zambia, and see how we source mining and industrial spares.</p>
          </div>
          <a className="begin" href={`#${first.id}`}><i><Arrow /></i>Follow the part</a>
        </div>

        <div className="chapters wrap">
          {stops.map((s, i) => (
            <section key={s.id} className={s.day ? "chapter day" : "chapter"} id={s.id}>
              <div className="copy">
                {s.label && <p className="label">{s.label}</p>}
                <h2>{s.title}</h2>
                <p>{s.text}</p>
                <p className="links">
                  {i === 0 && <a className="button" href={`#${stops[1].id}`}>Next stop <Arrow className="down" /></a>}
                  <Link href={s.link.href}>{s.link.text} <Arrow /></Link>
                  {i === stops.length - 1 && <a href="#contact">Talk to us <Arrow /></a>}
                </p>
              </div>
            </section>
          ))}
        </div>
      </section>

      <section className="section wrap" id="content">
        <div className="head split-head">
          <h2>Where the part goes</h2>
          <p>One flatbed, one crate, five places. Open a panel to look closer.</p>
        </div>
        <div className="strip">
          {stops.slice(0, 4).map((s, i) => (
            <div className="panel" key={s.id}>
              <img src={`/stills/close-${s.still}.webp`} alt={s.scene} loading="lazy" width={1500} height={1000} />
              <button type="button" aria-expanded={i === 0}><span>{["At the manufacturer", "In consolidation", "On Kafue Road", "In the mine workshop"][i]}</span><svg><use href="#i-plus" /></svg></button>
            </div>
          ))}
        </div>
      </section>

      <section className="systems" id="products">
        <div className="wrap section split">
          <div>
            <h2>Products and services</h2>
            <p>Core brands for mining and industrial operations, grouped by what they do.</p>
            <div className="tabs" role="tablist" aria-label="Product groups">
              {products.map((g, i) => (
                <button key={g.key} type="button" role="tab" aria-selected={i === 0} aria-controls={`t-${g.key}`} id={`b-${g.key}`} data-node={g.key} tabIndex={i === 0 ? 0 : -1}>{g.tab}</button>
              ))}
            </div>
            {products.map((g, i) => (
              <div key={g.key} role="tabpanel" id={`t-${g.key}`} aria-labelledby={`b-${g.key}`} hidden={i !== 0}>
                {g.items.map((it) => (
                  <div className="product" key={it.h}><h3>{it.h}</h3><p>{it.p}</p><p className="brands-line">{it.brands}</p></div>
                ))}
              </div>
            ))}
            <p className="links"><Link className="button" href="/brands/" prefetch={false}>Search all {brands.length.toLocaleString("en-GB")} brands <Arrow /></Link></p>
          </div>
          <svg className="diagram" viewBox="0 0 560 460" role="img" aria-label="Control, motion and flow parts joined on one order">
            <path className="wire" d="M90 350C190 350 170 120 280 120S370 330 470 330" />
            <path className="pulse" d="M90 350C190 350 170 120 280 120S370 330 470 330" />
            {[[90, 350, 428], [280, 120, 52], [470, 330, 408]].map(([x, y, ty], i) => (
              <g key={products[i].key} data-node={products[i].key} className={i === 0 ? "on" : undefined}>
                <circle cx={x} cy={y} r="46" /><use href={`#${products[i].icon}`} x={x - 18} y={y - 18} width="36" height="36" /><text x={x} y={ty}>{products[i].tab}</text>
              </g>
            ))}
          </svg>
        </div>
      </section>

      <section className="reel" id="how" aria-labelledby="reel-title">
        <div className="scenes" aria-hidden="true">
          {["wide-consolidation", "wide-road", "wide-pit"].map((n) => (
            <div key={n} style={{ ["--focus" as string]: "70% 50%" }}><img src={`/stills/${n}.webp`} alt="" loading="lazy" /></div>
          ))}
        </div>
        <div className="frame wrap">
          <div className="reel-top"><h2 id="reel-title">How an order works</h2><button className="motion" type="button" aria-label="Pause background motion" hidden><svg viewBox="0 0 24 24"><path d="M8 5v14M16 5v14" /></svg></button></div>
          <nav className="index" aria-label="Steps"><a href="#step-1"><span>01</span> Ask</a><a href="#step-2"><span>02</span> Source</a><a href="#step-3"><span>03</span> Deliver</a></nav>
        </div>
        <div className="steps wrap">
          <article id="step-1"><h3>Tell us the part</h3><p>Send a part number, a specification or the application. We help you identify the right part.</p></article>
          <article id="step-2"><h3>We source and combine</h3><p>One supplier for many brands. Orders from several suppliers travel as one consignment.</p></article>
          <article id="step-3"><h3>We deliver and follow up</h3><p>Our Lusaka team coordinates delivery to your operation and follows up on the order.</p></article>
        </div>
      </section>

      <section className="section wrap" id="divisions">
        <div className="head split-head">
          <h2>Specialised divisions</h2>
          <p>The machines we keep supplied, from the pit to the field.</p>
        </div>
        <ol className="divisions">
          {divisions.map((d, i) => (
            <li key={d.h}>
              <span className="num">{String(i + 1).padStart(2, "0")}</span>
              <h3>{d.h}</h3>
              <p>{d.p}</p>
              <img src={`/photos/${d.photo}.webp`} alt={d.alt} loading="lazy" width={657} height={294} />
            </li>
          ))}
        </ol>
      </section>

      <section className="about-band" id="about">
        <div className="wrap section split top">
          <div>
            <p className="label">About us</p>
            <h2>Sigma’s local presence in Zambia</h2>
          </div>
          <div className="prose">
            <p>{company.name} is a local arm of Sigma Enterprises in Zambia. It combines Sigma’s industrial supply expertise, OTC International’s established trading and procurement capabilities, and Zambian entrepreneurship and regional expertise.</p>
            <p>The result is reliable, cost-effective spares procurement for Zambian mining and industry, with global sourcing and local expertise working on the same order.</p>
            <p className="links"><Link href="/about/" prefetch={false}>Vision, values and team <Arrow /></Link></p>
          </div>
        </div>
        <div className="wrap values">
          {values.map((v) => (<div key={v.h}><h3>{v.h}</h3><p>{v.p}</p></div>))}
        </div>
      </section>

      <section className="section wrap customers" aria-labelledby="customers-title">
        <h2 id="customers-title" className="label">Selected mining customers of the group</h2>
        <ul>
          {customers.map((c) => (<li key={c.name}><strong>{c.name}</strong><span>{c.where}</span></li>))}
        </ul>
        <p className="fine">These customer relationships are held within the {company.name} group of companies.</p>
      </section>

      <section className="section wrap split" id="contact">
        <div>
          <h2>Can’t find your brand or product? Just ask us.</h2>
          <p>Send the part number, the machine or the application. Our Lusaka team will come back to you.</p>
          <p className="links"><a className="button" href={`mailto:${company.email}`}>Email us <Arrow /></a></p>
        </div>
        <dl className="lines">
          <dt>Email</dt><dd><a href={`mailto:${company.email}`}>{company.email}</a></dd>
          <dt>Telephone</dt><dd>{company.phones.map((p) => (<a key={p.tel} href={`tel:${p.tel}`}>{p.label}</a>))}</dd>
          <dt>Lusaka office</dt><dd>{company.address.join(", ")}</dd>
        </dl>
      </section>
      <TourRuntime />
    </main>
  );
}
