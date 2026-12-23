"use client";

import { Analytics, type BeforeSend } from "@vercel/analytics/next";
import { useSyncExternalStore } from "react";

const cleanPage: BeforeSend = event => {
  if (event.type !== "pageview") return null;
  const url = new URL(event.url, window.location.origin);
  if (url.origin !== window.location.origin) return null;
  return { ...event, url: url.origin + url.pathname };
};

function enabled() {
  const privacy = navigator as Navigator & { globalPrivacyControl?: boolean };
  return process.env.NODE_ENV === "production"
    && ["dhyeysanghvi.com", "www.dhyeysanghvi.com"].includes(location.hostname)
    && navigator.doNotTrack !== "1" && !privacy.globalPrivacyControl;
}

function subscribe(refresh: () => void) {
  window.addEventListener("pageshow", refresh);
  return () => window.removeEventListener("pageshow", refresh);
}

export function SiteAnalytics() {
  const allowed = useSyncExternalStore(subscribe, enabled, () => false);
  return allowed ? <Analytics beforeSend={cleanPage} /> : null;
}
