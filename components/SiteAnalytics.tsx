"use client";

import { Analytics, type BeforeSendEvent } from "@vercel/analytics/next";

const KEY = "tt-notrack";

/**
 * Vercel Web Analytics, minus Tim's own visits.
 * Open any page with ?notrack=1 once in a browser to stop counting that browser;
 * ?notrack=0 turns counting back on.
 */
function beforeSend(event: BeforeSendEvent) {
  try {
    const flag = new URL(event.url).searchParams.get("notrack");
    if (flag === "1") localStorage.setItem(KEY, "1");
    if (flag === "0") localStorage.removeItem(KEY);
    if (localStorage.getItem(KEY)) return null;
  } catch {
    // storage blocked: count the visit as usual
  }
  return event;
}

export function SiteAnalytics() {
  return <Analytics beforeSend={beforeSend} />;
}
