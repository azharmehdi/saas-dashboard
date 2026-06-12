export const ROUTES = {
  dashboard: "/dashboard",
  home: "/",
  login: "/login",
  register: "/register",
} as const;

export type AppRoute = (typeof ROUTES)[keyof typeof ROUTES];

export const PRIMARY_NAV_ITEMS: Array<{ href: AppRoute; label: string }> = [
  { href: ROUTES.dashboard, label: "Dashboard" },
  { href: ROUTES.home, label: "Home" },
  { href: ROUTES.login, label: "Login" },
];
