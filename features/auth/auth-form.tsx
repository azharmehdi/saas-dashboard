import Link from "next/link";
import { Button } from "@/components/ui/button";
import { TextInput } from "@/components/ui/input";
import { APP_CONFIG } from "@/lib/constants";
import { ROUTES } from "@/lib/routes";

export function AuthForm({ mode }: { mode: "login" | "register" }) {
  const isRegister = mode === "register";

  return (
    <form className="grid gap-5">
      <div>
        <h2 className="text-2xl font-semibold text-foreground">
          {isRegister ? "Create account" : "Sign in"}
        </h2>
        <p className="mt-2 text-sm leading-6 text-muted">
          {isRegister
            ? "Set up your team workspace with a few essentials."
            : `Access your ${APP_CONFIG.name} portfolio dashboard and project queue.`}
        </p>
      </div>

      {isRegister ? (
        <TextInput
          autoComplete="name"
          label="Full name"
          placeholder="Avery Stone"
          required
          type="text"
        />
      ) : null}
      <TextInput
        autoComplete="email"
        label="Email"
        placeholder="avery@company.com"
        required
        type="email"
      />
      <TextInput
        autoComplete={isRegister ? "new-password" : "current-password"}
        label="Password"
        placeholder="Enter password"
        required
        type="password"
      />

      <Button type="submit">{isRegister ? "Create workspace" : "Sign in"}</Button>

      <p className="text-center text-sm text-muted">
        {isRegister ? "Already have an account?" : "New to TaskPilot?"}{" "}
        <Link
          className="font-semibold text-teal transition hover:text-teal-strong"
          href={isRegister ? ROUTES.login : ROUTES.register}
        >
          {isRegister ? "Sign in" : "Create one"}
        </Link>
      </p>
    </form>
  );
}
