import Link from "next/link";
import { Session } from "next-auth";
import { AuthControls } from "./auth-controls";

type SiteHeaderProps = {
  session: Session | null;
};

export function SiteHeader({ session }: SiteHeaderProps) {
  return (
    <header className="site-header">
      <Link className="brand-mark" href="/">
        OneApps
      </Link>

      <nav className="main-nav" aria-label="Main navigation">
        <Link href="/dashboard">Dashboard</Link>
        <Link href="/favorites">Favorites</Link>
        <Link href="/recent">Recent</Link>
        {session?.user.role === "ADMIN" ? <Link href="/admin">Admin</Link> : null}
      </nav>

      <div className="user-pill">
        {session ? (
          <>
            <span>{session.user.name}</span>
            <small>{session.user.role}</small>
            <AuthControls />
          </>
        ) : (
          <Link className="auth-link" href="/signin">
            Sign In
          </Link>
        )}
      </div>
    </header>
  );
}
