import { redirect } from "next/navigation";
import { SignInForm } from "../../components/sign-in-form";
import { getAppSession } from "../../lib/auth-options";

export default async function SignInPage() {
  const session = await getAppSession();
  if (session) redirect("/dashboard");
  return <main className="page-shell"><section className="workspace-hero sign-in-hero"><div><span className="eyebrow">Welcome back</span><h1>Your workspace is ready.</h1><p>Sign in to save services, keep a private launch history, and manage the directory if you are an owner.</p><SignInForm /></div><div className="hero-side-note"><span>Local development access</span><strong>Use the seeded member or owner credentials from your local environment.</strong><p>Replace the development credential provider with your chosen identity provider before production.</p></div></section></main>;
}
