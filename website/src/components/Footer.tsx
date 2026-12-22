import Link from "next/link";
import { company } from "@/content/site";

export default function Footer() {
  return (
    <footer>
      <div className="wrap foot">
        <Link className="brand" href="/" aria-label="Back to the start">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="logo" src="/brand/sigotc-logo-light.png" width={360} height={95} alt="" />
        </Link>
        <nav aria-label="Footer">
          <Link href="/#products">Products</Link><Link href="/brands/" prefetch={false}>Brands</Link><Link href="/about/" prefetch={false}>About</Link><Link href="/#contact">Contact</Link>
        </nav>
        <p>{company.name}, {company.address.join(", ")}</p>
        <p className="note">The 3D scenes on this site are illustrations, not photographs. Brand names belong to their owners.</p>
      </div>
    </footer>
  );
}
