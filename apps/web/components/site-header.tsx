import Link from "next/link";
import { Session } from "next-auth";
import { AuthControls } from "./auth-controls";

type SiteHeaderProps = { session: Session | null };
export function SiteHeader({ session }: SiteHeaderProps) {
  return <header className="site-header"><Link className="brand-mark" href="/"><span>◆</span> OneApps</Link><nav className="main-nav" aria-label="Main navigation"><Link href="/dashboard">Workspace</Link><Link href="/favorites">Saved</Link><Link href="/recent">Activity</Link>{session?.user.role === "ADMIN" ? <Link href="/admin">Directory admin</Link> : null}</nav><div className="user-pill">{session ? <><span>{session.user.name}</span><small>{session.user.role === "ADMIN" ? "Directory owner" : "Member"}</small><AuthControls /></> : <Link className="auth-link" href="/signin">Sign in</Link>}</div></header>;
}
