import { redirect } from "next/navigation";
import { PersonalizedSection } from "../../components/personalized-section";
import { getAppSession } from "../../lib/auth-options";
import { getAppsBySlugs } from "../../lib/catalog";
import { recentVisitSlugs } from "../../lib/user-data";

export default async function RecentPage() {
  const session = await getAppSession();

  if (!session) {
    redirect("/signin?callbackUrl=/recent");
  }

  const recentApps = await getAppsBySlugs(recentVisitSlugs);

  return (
    <main className="page-shell">
      <section className="hero compact-hero">
        <div className="hero-copy">
          <span className="eyebrow">Recent Visits</span>
          <h1>Jump back into what you opened last.</h1>
          <p>
            This placeholder view mirrors the recent visit history that we will
            later record through the redirect route and database layer.
          </p>
        </div>
      </section>

      <PersonalizedSection
        title="Recent activity"
        subtitle="A lightweight history of your latest launched apps."
        apps={recentApps}
      />
    </main>
  );
}
