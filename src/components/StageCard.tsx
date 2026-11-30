import { stages } from "@/data/stages";
import { cn } from "@/lib/utils";

export default function StageCard({ activeId }: { activeId: number }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
      {stages.map((stage) => (
        <article
          key={stage.id}
          className={cn(
            "rounded-2xl border p-5 transition-shadow hover:shadow-md",
            stage.id === activeId
              ? "border-emerald-800 bg-emerald-900 text-emerald-50"
              : "border-emerald-900/10 bg-white"
          )}
        >
          <h3 className="text-lg font-bold">{stage.title}</h3>
          <p
            className={cn(
              "mt-1 text-sm",
              stage.id === activeId ? "text-emerald-200" : "text-emerald-800/70"
            )}
          >
            {stage.subtitle}
          </p>
          <span
            className={cn(
              "mt-3 inline-block rounded-full px-3 py-1 text-xs font-medium",
              stage.id === activeId
                ? "bg-emerald-800 text-emerald-100"
                : "bg-emerald-50 text-emerald-900"
            )}
          >
            {stage.duration}
          </span>
          <ul className="mt-4 space-y-2 text-sm leading-relaxed">
            {stage.goals.map((goal) => (
              <li key={goal} className="flex gap-2">
                <span aria-hidden>✦</span>
                <span>{goal}</span>
              </li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  );
}
