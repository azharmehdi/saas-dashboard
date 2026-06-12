import { Badge } from "@/components/ui/badge";
import { Panel } from "@/components/ui/panel";
import type { Project, Task } from "@/types/project";

const columns: Array<{ id: Task["status"]; title: string }> = [
  { id: "todo", title: "To do" },
  { id: "in-progress", title: "In progress" },
  { id: "review", title: "Review" },
  { id: "done", title: "Done" },
];

const priorityVariant: Record<Task["priority"], "default" | "warning" | "danger"> = {
  High: "danger",
  Medium: "warning",
  Low: "default",
};

export function TaskBoard({ projects }: { projects: Project[] }) {
  const tasks = projects.flatMap((project) =>
    project.tasks.map((task) => ({
      ...task,
      projectName: project.name,
    })),
  );

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-foreground">Task flow</h2>
        <span className="text-sm font-medium text-muted">{tasks.length} tasks</span>
      </div>
      <div className="grid gap-4 xl:grid-cols-4">
        {columns.map((column) => {
          const columnTasks = tasks.filter((task) => task.status === column.id);

          return (
            <Panel key={column.id} className="min-h-72 p-4">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-foreground">{column.title}</h3>
                <span className="text-sm font-semibold text-muted">
                  {columnTasks.length}
                </span>
              </div>
              <div className="mt-4 grid gap-3">
                {columnTasks.map((task) => (
                  <article
                    key={task.id}
                    className="rounded-md border border-line bg-background p-3"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <p className="text-sm font-semibold leading-6 text-foreground">
                        {task.title}
                      </p>
                      <Badge variant={priorityVariant[task.priority]}>
                        {task.priority}
                      </Badge>
                    </div>
                    <p className="mt-2 text-sm text-muted">{task.projectName}</p>
                  </article>
                ))}
              </div>
            </Panel>
          );
        })}
      </div>
    </section>
  );
}
