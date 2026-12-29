import type { Metadata } from "next";
import "./globals.css";
import { WorkspaceProvider } from "@/lib/workspace-provider";
import { Shell } from "@/components/layout/shell";
export const metadata: Metadata = {
  title: {
    default: "DevOS — Personal Developer Workspace",
    template: "%s | DevOS",
  },
  description: "A private, local-first developer workspace.",
  robots: { index: false, follow: false },
};
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:z-50 focus:rounded-lg focus:bg-surface focus:p-3"
        >
          Skip to content
        </a>
        <WorkspaceProvider>
          <Shell>{children}</Shell>
        </WorkspaceProvider>
      </body>
    </html>
  );
}
