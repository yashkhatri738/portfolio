"use client";

import { useSyncExternalStore } from "react";

const formatter = new Intl.DateTimeFormat("en-IN", {
  hour: "2-digit",
  minute: "2-digit",
  hour12: true,
  timeZone: "Asia/Kolkata",
});

function subscribe(onChange: () => void) {
  const id = window.setInterval(onChange, 15_000);
  return () => window.clearInterval(id);
}

const getTime = () => formatter.format(new Date());
const getServerTime = () => "--:--";

/** Current time in Delhi, ticking on the client. */
export default function LocalTime() {
  const time = useSyncExternalStore(subscribe, getTime, getServerTime);
  return <time suppressHydrationWarning>{time}</time>;
}
