import type { Metadata } from "next";
import { APP_CONFIG } from "@/lib/constants";
import "./globals.css";

export const metadata: Metadata = {
  applicationName: APP_CONFIG.name,
  authors: [{ name: APP_CONFIG.name }],
  description: APP_CONFIG.description,
  keywords: ["project management", "SaaS", "Next.js", "TypeScript", "Tailwind"],
  metadataBase: new URL(APP_CONFIG.url),
  openGraph: {
    description: APP_CONFIG.description,
    siteName: APP_CONFIG.name,
    title: APP_CONFIG.name,
    type: "website",
    url: APP_CONFIG.url,
  },
  title: {
    default: APP_CONFIG.name,
    template: `%s | ${APP_CONFIG.name}`,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full overflow-x-hidden bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
