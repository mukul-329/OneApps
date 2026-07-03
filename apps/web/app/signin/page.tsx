import { redirect } from "next/navigation";
import { SignInForm } from "../../components/sign-in-form";
import { getAppSession } from "../../lib/auth-options";
import { getSafeDemoUsers } from "../../lib/demo-users";

export default async function SignInPage() {
  const session = await getAppSession();

  if (session) {
    redirect("/dashboard");
  }

  const demoUsers = getSafeDemoUsers();

  return (
    <main className="page-shell">
      <section className="hero compact-hero">
        <div className="hero-copy">
          <span className="eyebrow">Sign In</span>
          <h1>Access your OneApps workspace.</h1>
          <p>
            Use one of the demo accounts below to test authentication, role-aware
            navigation, and admin access.
          </p>
          <SignInForm />
        </div>
        <div className="hero-panel">
          <p className="panel-title">Demo accounts</p>
          <ul>
            {demoUsers.map((user) => (
              <li key={user.email}>
                {user.email} ({user.role})
              </li>
            ))}
          </ul>
          <p className="demo-password">Password: Password@123</p>
        </div>
      </section>
    </main>
  );
}
