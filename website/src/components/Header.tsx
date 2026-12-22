"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const nav = [
  { href: "/#products", label: "Products", page: "" },
  { href: "/#divisions", label: "Divisions", page: "" },
  { href: "/brands/", label: "Brands", page: "/brands" },
  { href: "/about/", label: "About", page: "/about" },
];

export default function Header() {
  const path = usePathname().replace(/\/$/, "");
  return (
    <header className="site">
      <div className="wrap bar">
        <Link className="brand" href="/" aria-label="SIGOTC Industrial home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="logo" src="/brand/sigotc-logo.png" width={360} height={95} alt="" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="logo light" src="/brand/sigotc-logo-light.png" width={360} height={95} alt="" />
        </Link>
        <nav id="nav" aria-label="Main">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} prefetch={n.page ? false : undefined} aria-current={n.page && path === n.page ? "page" : undefined}>{n.label}</Link>
          ))}
        </nav>
        <div className="actions">
          <Link className="button small" href="/#contact">Contact us <svg><use href="#i-arrow" /></svg></Link>
          <button id="menu" type="button" aria-expanded="false" aria-controls="nav" aria-label="Open menu"><span></span><span></span></button>
        </div>
      </div>
    </header>
  );
}
