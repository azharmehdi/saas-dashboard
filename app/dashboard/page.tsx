import type { Metadata } from "next";
import { AppShell } from "@/components/layout/app-shell";
import { Container } from "@/components/layout/container";
import { projects, activityItems } from "@/data/projects";
import { ActivityFeed } from "@/features/dashboard/activity-feed";
import { MetricsGrid } from "@/features/dashboard/metrics-grid";
import { ProjectCard } from "@/features/projects/project-card";
import { TaskBoard } from "@/features/projects/task-board";
import { APP_CONFIG, APP_COPY } from "@/lib/constants";

export const metadata: Metadata = {
  description: `Portfolio health and delivery overview for ${APP_CONFIG.name}.`,
  title: "Dashboard",
};

export default function DashboardPage() {
  return (
    <AppShell>
      <Container className="space-y-8 px-0">
        <section className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-teal">
              {APP_COPY.dashboardEyebrow}
            </p>
            <h1 className="mt-2 text-4xl font-semibold tracking-normal text-foreground">
              {APP_COPY.dashboardTitle}
            </h1>
            <p className="mt-3 max-w-2xl text-base leading-7 text-muted">
              Active projects, task movement, and team signals for the current operating
              cycle.
            </p>
          </div>
        </section>

        <MetricsGrid projects={projects} />

        <section className="grid gap-5 xl:grid-cols-[1fr_360px]">
          <div className="space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold text-foreground">
                Priority projects
              </h2>
              <span className="text-sm font-medium text-muted">
                {projects.length} active
              </span>
            </div>
            <div className="grid gap-4 lg:grid-cols-2">
              {projects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          </div>
          <ActivityFeed items={activityItems} />
        </section>

        <TaskBoard projects={projects} />
      </Container>
    </AppShell>
  );
}
