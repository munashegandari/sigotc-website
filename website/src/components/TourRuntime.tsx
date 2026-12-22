"use client";
import { useEffect } from "react";

// Starts the scroll tour once the page has rendered, and stops it when the route changes.
export default function TourRuntime() {
  useEffect(() => {
    let stop: (() => void) | undefined, gone = false;
    import("@/tour/tour").then((m) => { if (!gone) stop = m.initTour(); });
    return () => { gone = true; stop?.(); };
  }, []);
  return null;
}
