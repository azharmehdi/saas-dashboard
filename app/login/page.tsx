import type { Metadata } from "next";
import { AuthForm } from "@/features/auth/auth-form";
import { AuthShell } from "@/components/layout/auth-shell";
import { APP_CONFIG } from "@/lib/constants";

export const metadata: Metadata = {
  description: `Sign in to ${APP_CONFIG.name}.`,
  title: "Login",
};

export default function LoginPage() {
  return (
    <AuthShell
      eyebrow="Welcome back"
      title="Return to your workspace"
      description="Review project health, approvals, and focus work from a single dashboard."
    >
      <AuthForm mode="login" />
    </AuthShell>
  );
}
