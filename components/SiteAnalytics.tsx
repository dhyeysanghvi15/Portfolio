"use client";

import { Analytics, type BeforeSend } from "@vercel/analytics/next";
import { useEffect, useState } from "react";

const cleanPage: BeforeSend = event => {
  if (event.type !== "pageview") return null;
  const url = new URL(event.url, window.location.origin);
  if (url.origin !== window.location.origin) return null;
  return { ...event, url: url.origin + url.pathname };
};

export function SiteAnalytics() {
  const [enabled, setEnabled] = useState(false);
  useEffect(() => {
    const privacy = navigator as Navigator & { globalPrivacyControl?: boolean };
    setEnabled(process.env.NODE_ENV === "production"
      && ["dhyeysanghvi.com", "www.dhyeysanghvi.com"].includes(location.hostname)
      && navigator.doNotTrack !== "1" && !privacy.globalPrivacyControl);
  }, []);
  return enabled ? <Analytics beforeSend={cleanPage} /> : null;
}
