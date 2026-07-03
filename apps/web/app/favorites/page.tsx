import { redirect } from "next/navigation";
import { PersonalizedSection } from "../../components/personalized-section";
import { getAppSession } from "../../lib/auth-options";
import { getAppsBySlugs } from "../../lib/catalog";
import { favoriteAppSlugs } from "../../lib/user-data";

export default async function FavoritesPage() {
  const session = await getAppSession();

  if (!session) {
    redirect("/signin?callbackUrl=/favorites");
  }

  const favoriteApps = await getAppsBySlugs(favoriteAppSlugs);

  return (
    <main className="page-shell">
      <section className="hero compact-hero">
        <div className="hero-copy">
          <span className="eyebrow">Favorites</span>
          <h1>Your most-used apps, kept close.</h1>
          <p>
            This page is the first personalized view for saved apps. Later we
            will connect it to user accounts and persistent database storage.
          </p>
        </div>
      </section>

      <PersonalizedSection
        title="Saved apps"
        subtitle="Quick access to the platforms you open most often."
        apps={favoriteApps}
      />
    </main>
  );
}
