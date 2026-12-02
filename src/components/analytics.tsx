"use client";

import * as React from "react";

const ENDPOINT = "https://nareshkhatri.dev/api/collect";
const KEY = "portfolio:site";

const isLocal = (h: string) =>
  h === "localhost" ||
  h === "127.0.0.1" ||
  h === "nareshkhatri.dev" ||
  h.endsWith(".nareshkhatri.dev");

// Upstream template telemetry: a deployed copy can report its hostname once
// per browser. This is opt-in via NEXT_PUBLIC_REPORT_TEMPLATE_USAGE=true.
export default function Analytics() {
  React.useEffect(() => {
    if (process.env.NEXT_PUBLIC_REPORT_TEMPLATE_USAGE !== "true") return;

    const host = window.location.hostname;
    if (isLocal(host)) return;

    try {
      if (localStorage.getItem(KEY) === host) return;
      localStorage.setItem(KEY, host);
    } catch {
      /* private mode */
    }

    const body = new Blob([JSON.stringify({ host })], { type: "text/plain" });
    navigator.sendBeacon?.(ENDPOINT, body);
  }, []);

  return null;
}
