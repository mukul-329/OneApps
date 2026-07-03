import "./globals.css";
import type { Metadata } from "next";
import { ReactNode } from "react";
import { SiteHeader } from "../components/site-header";
import { getAppSession } from "../lib/auth-options";
import { Providers } from "./providers";

export const metadata: Metadata = {
  title: "OneApps Platform",
  description: "A unified launcher for the apps and websites you use every day."
};

type RootLayoutProps = {
  children: ReactNode;
};

export default function RootLayout({ children }: RootLayoutProps) {
  const sessionPromise = getAppSession();

  return (
    <html lang="en">
      <body>
        <Providers>
          <LayoutBody sessionPromise={sessionPromise}>{children}</LayoutBody>
        </Providers>
      </body>
    </html>
  );
}

type LayoutBodyProps = RootLayoutProps & {
  sessionPromise: ReturnType<typeof getAppSession>;
};

async function LayoutBody({ children, sessionPromise }: LayoutBodyProps) {
  const session = await sessionPromise;

  return (
    <>
      <SiteHeader session={session} />
      {children}
    </>
  );
}
