import { HeartHandshake, PhoneCall, ShieldCheck, Undo2 } from "lucide-react";

const POINTS = [
  {
    icon: ShieldCheck,
    title: "No tech skills needed",
    text: "If you can send an email, you can do this. We start from zero.",
  },
  {
    icon: PhoneCall,
    title: "We help you get in",
    text: "Stuck joining? Ring or message us and a real person walks you through it.",
  },
  {
    icon: Undo2,
    title: "Change your mind freely",
    text: "Move to another date or cancel — see our refunds and rescheduling page.",
  },
  {
    icon: HeartHandshake,
    title: "No silly questions",
    text: "Small groups, patient teachers, and nobody rushing you along.",
  },
];

export function Reassurance({ compact = false }: { compact?: boolean }) {
  if (compact) {
    return (
      <ul className="flex flex-wrap gap-2 text-base font-semibold">
        {POINTS.slice(0, 3).map((p) => (
          <li
            key={p.title}
            className="inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-2"
          >
            <p.icon aria-hidden className="h-5 w-5 text-joy-blue" />
            {p.title}
          </li>
        ))}
      </ul>
    );
  }

  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {POINTS.map((p) => (
        <div key={p.title} className="rounded-[32px] bg-card p-6 shadow-soft">
          <p.icon aria-hidden className="h-8 w-8 text-joy-blue" />
          <h3 className="mt-3 font-display text-2xl">{p.title}</h3>
          <p className="mt-2 text-base text-muted-foreground">{p.text}</p>
        </div>
      ))}
    </div>
  );
}
