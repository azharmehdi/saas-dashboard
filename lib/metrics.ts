import type { Project } from "@/types/project";

export function getProjectMetrics(projects: Project[]) {
  const tasks = projects.flatMap((project) => project.tasks);
  const doneTasks = tasks.filter((task) => task.status === "done").length;

  return {
    activeProjects: projects.length,
    atRiskProjects: projects.filter((project) => project.status !== "On track").length,
    averageProgress: Math.round(
      projects.reduce((total, project) => total + project.progress, 0) /
        Math.max(projects.length, 1),
    ),
    doneTasks,
    openTasks: tasks.length - doneTasks,
    totalBudget: projects.reduce((total, project) => total + project.budget, 0),
  };
}

export function formatCurrency(value: number) {
  return new Intl.NumberFormat("en", {
    currency: "USD",
    maximumFractionDigits: 0,
    notation: "compact",
    style: "currency",
  }).format(value);
}
