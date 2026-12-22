import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import SiteRuntime from "@/components/SiteRuntime";
import Symbols from "@/components/Symbols";
import "./globals.css";

const archivo = Archivo({ subsets: ["latin"], variable: "--font-archivo", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://www.sigotc-industrial.co.zm"),
  title: { default: "SIGOTC Industrial | Mining and industrial spares, Lusaka", template: "%s | SIGOTC Industrial" },
  description: "Follow one spare part from the manufacturer to a mine in Zambia. SIGOTC Industrial Zambia Limited sources mining and industrial spares from leading global brands, from Lusaka.",
};

export const viewport: Viewport = { themeColor: "#0b1733", viewportFit: "cover" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={archivo.variable} suppressHydrationWarning>
      <head>
        {/* Hiding and motion rules sit behind .js, so the page is complete if scripts never run. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <Symbols />
        <a className="skip" href="#content">Skip to content</a>
        <Header />
        {children}
        <Footer />
        <a className="return" href="#top" aria-label="Back to the top">
          <svg className="ring" viewBox="0 0 36 36"><circle cx="18" cy="18" r="16.5" pathLength={100} /></svg>
          <svg className="up"><use href="#i-arrow" /></svg>
        </a>
        <SiteRuntime />
      </body>
    </html>
  );
}
