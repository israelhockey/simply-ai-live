const TOOLS = [
  { name: "ChatGPT", color: "border-joy-blue text-joy-blue" },
  { name: "Canva", color: "border-joy-pink text-joy-pink" },
  { name: "Lovable", color: "border-joy-teal text-joy-teal" },
  { name: "Gamma", color: "border-joy-yellow text-[#a97400]" },
] as const;

const POSITIONS = [
  "left-0 top-2 -rotate-12 float-badge",
  "right-0 top-16 rotate-6 float-badge-slow",
  "left-8 bottom-2 rotate-3 float-badge-slow",
  "right-10 bottom-6 -rotate-6 float-badge",
] as const;

/** Small "tools we teach" badges that drift gently around the hero. */
export function ToolBadges() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 hidden md:block">
      {TOOLS.map((tool, i) => (
        <span
          key={tool.name}
          className={`absolute rounded-2xl border-2 bg-card px-4 py-2 text-base font-semibold shadow-soft ${tool.color} ${POSITIONS[i]}`}
        >
          {tool.name}
        </span>
      ))}
    </div>
  );
}

export function ToolStrip() {
  return (
    <ul className="flex flex-wrap items-center justify-center gap-3">
      {TOOLS.map((tool) => (
        <li
          key={tool.name}
          className={`rounded-full border-2 bg-card px-4 py-2 text-base font-semibold ${tool.color}`}
        >
          {tool.name}
        </li>
      ))}
    </ul>
  );
}
