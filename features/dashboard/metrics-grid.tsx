"use client";

import { Panel } from "@/components/ui/panel";
import { formatCurrency } from "@/lib/metrics";
import { useProjectMetrics } from "@/hooks/use-project-metrics";
import type { Project } from "@/types/project";

export function MetricsGrid({ projects }: { projects: Project[] }) {
  const metrics = useProjectMetrics(projects);
  const metricCards = [
    {
      label: "Active projects",
      value: metrics.activeProjects.toString(),
      detail: `${metrics.atRiskProjects} need attention`,
    },
    {
      label: "Open tasks",
      value: metrics.openTasks.toString(),
      detail: `${metrics.doneTasks} completed`,
    },
    {
      label: "Average progress",
      value: `${metrics.averageProgress}%`,
      detail: "Across active work",
    },
    {
      label: "Managed budget",
      value: formatCurrency(metrics.totalBudget),
      detail: "Frontend sample data",
    },
  ];

  return (
    <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {metricCards.map((metric) => (
        <Panel key={metric.label} className="p-5">
          <p className="text-sm font-medium text-muted">{metric.label}</p>
          <p className="mt-3 text-3xl font-semibold text-foreground">{metric.value}</p>
          <p className="mt-2 text-sm text-muted">{metric.detail}</p>
        </Panel>
      ))}
    </section>
  );
}
