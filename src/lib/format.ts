export const CATEGORY_LABELS: Record<string, string> = {
  free: "Free Introduction",
  beginner: "Beginner",
  everyday: "Everyday Life",
  business: "Business",
  websites: "Hands-On",
};

export const FILTERS = [
  { id: "all", label: "All Classes" },
  { id: "free", label: "Free" },
  { id: "beginner", label: "Beginner" },
  { id: "everyday", label: "Everyday Life" },
  { id: "business", label: "Business" },
  { id: "websites", label: "Websites" },
  { id: "in-person", label: "In Person" },
] as const;

export function formatPrice(cents: number, currency = "USD"): string {
  if (cents === 0) return "Free";
  const symbol = currency === "ILS" ? "₪" : "$";
  const amount = cents % 100 === 0 ? String(cents / 100) : (cents / 100).toFixed(2);
  return `${symbol}${amount}`;
}

export function detectTimezone(): string {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";
  } catch {
    return "UTC";
  }
}

export function timezoneLabel(tz: string): string {
  return tz.replace(/_/g, " ");
}

export function formatInZone(iso: string, timeZone: string, opts: Intl.DateTimeFormatOptions) {
  try {
    return new Intl.DateTimeFormat("en-GB", { ...opts, timeZone }).format(new Date(iso));
  } catch {
    return new Intl.DateTimeFormat("en-GB", opts).format(new Date(iso));
  }
}

export function formatFullDate(iso: string, tz: string) {
  return formatInZone(iso, tz, { weekday: "long", day: "numeric", month: "long", year: "numeric" });
}

export function formatDayDate(iso: string, tz: string) {
  return formatInZone(iso, tz, { weekday: "long", day: "numeric", month: "long" });
}

export function formatTime(iso: string, tz: string) {
  return formatInZone(iso, tz, { hour: "2-digit", minute: "2-digit", hour12: false });
}

// Israel + North American times for the same moment, so people can compare at a glance.
export function multiZoneTimes(iso: string) {
  return [
    { label: "Israel", time: formatTime(iso, "Asia/Jerusalem") },
    { label: "New York", time: formatTime(iso, "America/New_York") },
    { label: "Chicago", time: formatTime(iso, "America/Chicago") },
    { label: "Los Angeles", time: formatTime(iso, "America/Los_Angeles") },
  ];
}

export function multiZoneLine(iso: string) {
  return multiZoneTimes(iso)
    .map((z) => `${z.label} ${z.time}`)
    .join(" · ");
}

const MONTHS_SHORT = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

// Built from parts so server and client render byte-identical text
// (ICU data differs between runtimes: "Sep" vs "Sept").
export function formatShort(iso: string, tz: string) {
  const opts: Intl.DateTimeFormatOptions = {
    day: "numeric",
    month: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  };
  let parts: Intl.DateTimeFormatPart[];
  try {
    parts = new Intl.DateTimeFormat("en-GB", { ...opts, timeZone: tz }).formatToParts(
      new Date(iso),
    );
  } catch {
    parts = new Intl.DateTimeFormat("en-GB", opts).formatToParts(new Date(iso));
  }
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  const month = MONTHS_SHORT[Number(get("month")) - 1] ?? get("month");
  return `${get("day")} ${month}, ${get("hour")}:${get("minute")}`;
}

export function formatFormat(format: string): string {
  return format === "in_person" ? "In person" : "Live on Zoom";
}

export function calendarLinks(params: {
  title: string;
  startIso: string;
  durationMinutes: number;
  details: string;
  location: string;
}) {
  const start = new Date(params.startIso);
  const end = new Date(start.getTime() + params.durationMinutes * 60000);
  const stamp = (d: Date) => d.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
  const google = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
    params.title,
  )}&dates=${stamp(start)}/${stamp(end)}&details=${encodeURIComponent(
    params.details,
  )}&location=${encodeURIComponent(params.location)}`;
  const outlook = `https://outlook.live.com/calendar/0/deeplink/compose?path=/calendar/action/compose&rru=addevent&subject=${encodeURIComponent(
    params.title,
  )}&startdt=${start.toISOString()}&enddt=${end.toISOString()}&body=${encodeURIComponent(
    params.details,
  )}&location=${encodeURIComponent(params.location)}`;
  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "BEGIN:VEVENT",
    `DTSTART:${stamp(start)}`,
    `DTEND:${stamp(end)}`,
    `SUMMARY:${params.title}`,
    `DESCRIPTION:${params.details}`,
    `LOCATION:${params.location}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\n");
  const apple = `data:text/calendar;charset=utf-8,${encodeURIComponent(ics)}`;
  return { google, outlook, apple };
}
