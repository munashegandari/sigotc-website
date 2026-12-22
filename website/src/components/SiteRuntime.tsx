"use client";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

// Header, menu, panels, tabs and the progress ring. Re-wired on every route change.
export default function SiteRuntime() {
  const path = usePathname();
  useEffect(() => {
    let stop: (() => void) | undefined, gone = false;
    import("@/tour/site").then((m) => { if (!gone) stop = m.initSite(); });
    return () => { gone = true; stop?.(); };
  }, [path]);
  return null;
}
