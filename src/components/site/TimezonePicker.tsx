import { COMMON_TIMEZONES } from "@/hooks/use-timezone";
import { timezoneLabel } from "@/lib/format";

export function TimezonePicker({
  timezone,
  onChange,
}: {
  timezone: string;
  onChange: (tz: string) => void;
}) {
  const options = COMMON_TIMEZONES.includes(timezone)
    ? COMMON_TIMEZONES
    : [timezone, ...COMMON_TIMEZONES];

  return (
    <div className="flex items-center gap-3">
      <label htmlFor="timezone" className="text-base font-medium text-foreground">
        Show times in
      </label>
      <select
        id="timezone"
        value={timezone}
        onChange={(e) => onChange(e.target.value)}
        className="h-12 rounded-xl border border-input bg-background px-3 text-base"
      >
        {options.map((tz) => (
          <option key={tz} value={tz}>
            {timezoneLabel(tz)}
          </option>
        ))}
      </select>
    </div>
  );
}
