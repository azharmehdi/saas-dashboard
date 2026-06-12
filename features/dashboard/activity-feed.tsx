import { Panel } from "@/components/ui/panel";
import type { ActivityItem } from "@/types/project";

export function ActivityFeed({ items }: { items: ActivityItem[] }) {
  return (
    <Panel className="h-fit p-5">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-foreground">Activity</h2>
        <span className="text-xs font-semibold uppercase tracking-wide text-muted">
          Updated
        </span>
      </div>
      <div className="mt-5 grid gap-4">
        {items.map((item) => (
          <article key={item.id} className="border-l-2 border-line pl-4">
            <p className="text-sm font-semibold text-foreground">{item.title}</p>
            <p className="mt-1 text-sm text-muted">{item.project}</p>
            <p className="mt-2 text-xs font-medium uppercase tracking-wide text-muted">
              {item.time}
            </p>
          </article>
        ))}
      </div>
    </Panel>
  );
}
