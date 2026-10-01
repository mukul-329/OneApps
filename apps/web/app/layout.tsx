import "./globals.css";
import type { Metadata } from "next";
import { ReactNode } from "react";
import { SiteHeader } from "../components/site-header";
import { getAppSession } from "../lib/auth-options";
import { Providers } from "./providers";

export const metadata: Metadata = { title: "OneApps | Your service workspace", description: "A private launch workspace for the online services you use every day." };
type RootLayoutProps = { children: ReactNode };
export default function RootLayout({ children }: RootLayoutProps) { const sessionPromise = getAppSession(); return <html lang="en"><body><Providers><LayoutBody sessionPromise={sessionPromise}>{children}</LayoutBody></Providers></body></html>; }
async function LayoutBody({ children, sessionPromise }: RootLayoutProps & { sessionPromise: ReturnType<typeof getAppSession> }) { const session = await sessionPromise; return <><SiteHeader session={session} />{children}</>; }
