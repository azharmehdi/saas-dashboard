import Link from "next/link";
import { LinkButton } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Container } from "@/components/layout/container";
import { Panel } from "@/components/ui/panel";
import { projects, activityItems } from "@/data/projects";
import { ProjectCard } from "@/features/projects/project-card";
import { APP_CONFIG } from "@/lib/constants";
import { ROUTES } from "@/lib/routes";

export default function Home() {
  const featuredProjects = projects.slice(0, 2);

  return (
    <main className="min-h-screen bg-background">
      <header className="border-b border-line bg-panel/80 backdrop-blur">
        <Container className="flex items-center justify-between py-5">
          <Link
            href={ROUTES.home}
            className="text-lg font-semibold tracking-tight text-foreground"
          >
            {APP_CONFIG.name}
          </Link>
          <nav className="hidden items-center gap-6 text-sm font-medium text-muted md:flex">
            <Link href={ROUTES.dashboard} className="transition hover:text-foreground">
              Dashboard
            </Link>
            <Link href={ROUTES.login} className="transition hover:text-foreground">
              Login
            </Link>
            <LinkButton href={ROUTES.register} size="sm">
              Start workspace
            </LinkButton>
          </nav>
        </Container>
      </header>

      <Container
        as="section"
        className="grid gap-10 py-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:py-16"
      >
        <div className="space-y-7">
          <Badge variant="info">Project management SaaS</Badge>
          <div className="space-y-5">
            <h1 className="max-w-3xl text-5xl font-semibold leading-tight tracking-normal text-foreground md:text-6xl">
              {APP_CONFIG.name}
            </h1>
            <p className="max-w-2xl text-lg leading-8 text-muted">
              {APP_CONFIG.tagline}
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <LinkButton href={ROUTES.dashboard}>Open dashboard</LinkButton>
            <LinkButton href={ROUTES.login} variant="secondary">
              Sign in
            </LinkButton>
          </div>
        </div>

        <Panel className="p-5 shadow-sm">
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between border-b border-line pb-4">
              <div>
                <p className="text-sm font-medium text-muted">Today</p>
                <h2 className="text-2xl font-semibold text-foreground">
                  Workspace command center
                </h2>
              </div>
              <Badge variant="success">Live data</Badge>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              {featuredProjects.map((project) => (
                <ProjectCard key={project.id} project={project} compact />
              ))}
            </div>
            <div className="grid gap-3">
              {activityItems.slice(0, 3).map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between rounded-md border border-line bg-background px-4 py-3"
                >
                  <div>
                    <p className="text-sm font-semibold text-foreground">
                      {item.title}
                    </p>
                    <p className="text-sm text-muted">{item.project}</p>
                  </div>
                  <span className="text-xs font-medium uppercase tracking-wide text-muted">
                    {item.time}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </Panel>
      </Container>
    </main>
  );
}
