import type { Metadata } from "next";
import { AuthForm } from "@/features/auth/auth-form";
import { AuthShell } from "@/components/layout/auth-shell";
import { APP_CONFIG } from "@/lib/constants";

export const metadata: Metadata = {
  description: `Create a ${APP_CONFIG.name} workspace.`,
  title: "Register",
};

export default function RegisterPage() {
  return (
    <AuthShell
      eyebrow="Create workspace"
      title="Start a cleaner project rhythm"
      description="Invite your team into a focused project hub with milestones, ownership, and task flow."
    >
      <AuthForm mode="register" />
    </AuthShell>
  );
}
