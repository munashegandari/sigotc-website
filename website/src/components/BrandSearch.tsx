"use client";
import { useState } from "react";

// Filters the server-rendered list in place, so every brand is readable without JavaScript.
export default function BrandSearch({ total }: { total: number }) {
  const [query, setQuery] = useState("");
  const [shown, setShown] = useState(total);
  function filter(value: string) {
    setQuery(value);
    const q = value.trim().toLowerCase(); let count = 0;
    document.querySelectorAll<HTMLElement>("[data-letter]").forEach((group) => {
      let any = false;
      group.querySelectorAll("li").forEach((li) => { const hit = !q || li.textContent!.toLowerCase().includes(q); li.hidden = !hit; if (hit) { any = true; count++; } });
      group.hidden = !any;
    });
    setShown(count);
  }
  return (
    <div className="brand-search">
      <label htmlFor="brand-q"><svg><use href="#i-search" /></svg><span className="visually-hidden">Search brands</span></label>
      <input id="brand-q" type="search" placeholder="Search brands, e.g. SKF or Siemens" value={query} onChange={(e) => filter(e.target.value)} autoComplete="off" />
      <p aria-live="polite">{query ? (shown ? `${shown} of ${total} brands` : "Not on the list? Email us and ask.") : `${total} brands`}</p>
    </div>
  );
}
