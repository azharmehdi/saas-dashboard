import { Badge } from "@/components/ui/badge";
import { Panel } from "@/components/ui/panel";
import type { Project, ProjectStatus } from "@/types/project";
import { cn } from "@/lib/utils";

const statusVariant: Record<ProjectStatus, "success" | "warning" | "danger"> = {
  "On track": "success",
  "At risk": "warning",
  Blocked: "danger",
};

export function ProjectCard({
  compact = false,
  project,
}: {
  compact?: boolean;
  project: Project;
}) {
  return (
    <Panel className={cn("p-5", compact && "p-4")}>
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-muted">{project.owner}</p>
          <h3 className="mt-1 text-lg font-semibold text-foreground">{project.name}</h3>
        </div>
        <Badge variant={statusVariant[project.status]}>{project.status}</Badge>
      </div>

      <div className="mt-5">
        <div className="flex items-center justify-between text-sm">
          <span className="font-medium text-muted">Progress</span>
          <span className="font-semibold text-foreground">{project.progress}%</span>
        </div>
        <div className="mt-2 h-2 rounded-full bg-background">
          <div
            className="h-2 rounded-full bg-teal"
            style={{ width: `${project.progress}%` }}
          />
        </div>
      </div>

      {!compact ? (
        <div className="mt-5 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <Badge key={tag}>{tag}</Badge>
          ))}
        </div>
      ) : null}

      <div className="mt-5 flex items-center justify-between border-t border-line pt-4 text-sm">
        <span className="font-medium text-muted">Due {project.dueDate}</span>
        <span className="font-semibold text-foreground">
          {project.team.length} members
        </span>
      </div>
    </Panel>
  );
}
