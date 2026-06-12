import Link from "next/link";
import type { ReactNode } from "react";
import { LinkButton } from "@/components/ui/button";
import { APP_CONFIG, APP_COPY } from "@/lib/constants";
import { PRIMARY_NAV_ITEMS, ROUTES } from "@/lib/routes";

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-background">
      <aside className="fixed inset-y-0 left-0 hidden w-64 border-r border-line bg-panel px-5 py-6 lg:block">
        <Link
          href={ROUTES.home}
          className="text-xl font-semibold tracking-tight text-foreground"
        >
          {APP_CONFIG.name}
        </Link>
        <nav className="mt-8 grid gap-2">
          {PRIMARY_NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              className="rounded-md px-3 py-2 text-sm font-medium text-muted transition hover:bg-background hover:text-foreground"
              href={item.href}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="absolute inset-x-5 bottom-6 rounded-lg border border-line bg-background p-4">
          <p className="text-sm font-semibold text-foreground">Sprint close</p>
          <p className="mt-1 text-sm leading-6 text-muted">12 items ready for review</p>
        </div>
      </aside>

      <div className="lg:pl-64">
        <header className="sticky top-0 z-10 border-b border-line bg-panel/85 backdrop-blur">
          <div className="flex items-center justify-between px-6 py-4">
            <div>
              <p className="text-sm font-medium text-muted">Friday, June 12</p>
              <p className="text-sm font-semibold text-foreground">
                {APP_COPY.workspaceLabel}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <LinkButton href={ROUTES.register} size="sm" variant="secondary">
                Invite team
              </LinkButton>
              <div className="flex h-10 w-10 items-center justify-center rounded-md bg-teal text-sm font-semibold text-white">
                TP
              </div>
            </div>
          </div>
        </header>
        <main className="px-6 py-8">{children}</main>
      </div>
    </div>
  );
}
