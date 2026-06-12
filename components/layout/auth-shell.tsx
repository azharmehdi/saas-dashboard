import Link from "next/link";
import type { ReactNode } from "react";
import { Badge } from "@/components/ui/badge";
import { Container } from "@/components/layout/container";
import { Panel } from "@/components/ui/panel";
import { APP_CONFIG } from "@/lib/constants";
import { ROUTES } from "@/lib/routes";

export function AuthShell({
  children,
  description,
  eyebrow,
  title,
}: {
  children: ReactNode;
  description: string;
  eyebrow: string;
  title: string;
}) {
  return (
    <main className="grid min-h-screen bg-background lg:grid-cols-[0.9fr_1.1fr]">
      <section className="flex flex-col justify-between border-r border-line bg-panel px-6 py-7">
        <Link href={ROUTES.home} className="text-lg font-semibold text-foreground">
          {APP_CONFIG.name}
        </Link>
        <Container className="my-16 max-w-xl px-0" size="default">
          <Badge variant="info">{eyebrow}</Badge>
          <h1 className="text-4xl font-semibold leading-tight tracking-normal text-foreground md:text-5xl">
            {title}
          </h1>
          <p className="text-base leading-7 text-muted">{description}</p>
        </Container>
        <p className="text-sm text-muted">{APP_CONFIG.status}</p>
      </section>

      <section className="flex items-center justify-center px-6 py-10">
        <Panel className="w-full max-w-md p-6 shadow-sm">{children}</Panel>
      </section>
    </main>
  );
}
