import { useCallback, useEffect, useState } from "react";
import { detectTimezone } from "@/lib/format";

const KEY = "ams-timezone";

export const COMMON_TIMEZONES = [
  "Asia/Jerusalem",
  "Europe/London",
  "Europe/Paris",
  "America/New_York",
  "America/Chicago",
  "America/Denver",
  "America/Los_Angeles",
  "America/Toronto",
  "Australia/Sydney",
  "UTC",
];

export function useTimezone() {
  const [timezone, setTimezoneState] = useState("UTC");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const stored = typeof window !== "undefined" ? window.localStorage.getItem(KEY) : null;
    setTimezoneState(stored || detectTimezone());
    setReady(true);
  }, []);

  const setTimezone = useCallback((tz: string) => {
    setTimezoneState(tz);
    try {
      window.localStorage.setItem(KEY, tz);
    } catch {
      /* ignore */
    }
  }, []);

  return { timezone, setTimezone, ready };
}
