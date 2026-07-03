import { redirect } from "next/navigation";
import { CatalogBrowser } from "../../components/catalog-browser";
import { CategoryCard } from "../../components/category-card";
import { PersonalizedSection } from "../../components/personalized-section";
import { getAppSession } from "../../lib/auth-options";
import { getAppsBySlugs } from "../../lib/catalog";
import { getCatalogApps, getCatalogCategories } from "../../lib/catalog-data";
import { favoriteAppSlugs, recentVisitSlugs } from "../../lib/user-data";

export default async function DashboardPage() {
  const session = await getAppSession();

  if (!session) {
    redirect("/signin?callbackUrl=/dashboard");
  }

  const categories = await getCatalogCategories();
  const featuredApps = await getCatalogApps();
  const favoriteApps = await getAppsBySlugs(favoriteAppSlugs);
  const recentApps = await getAppsBySlugs(recentVisitSlugs);

  return (
    <main className="page-shell">
      <section className="hero compact-hero">
        <div className="hero-copy">
          <span className="eyebrow">Dashboard Preview</span>
          <h1>Find your apps faster.</h1>
          <p>
            This dashboard page is the starting point for category browsing,
            favorites, recent visits, and search-based discovery.
          </p>
        </div>
        <div className="hero-panel">
          <p className="panel-title">Next build targets</p>
          <ul>
            <li>Search and category filters</li>
            <li>User favorites</li>
            <li>Recent visit history</li>
            <li>Auth-aware experience</li>
          </ul>
        </div>
      </section>

      <section className="section-block">
        <div className="section-heading">
          <span>All categories</span>
          <h2>Start with a category, then jump to the official app.</h2>
        </div>
        <div className="grid categories-grid">
          {categories.map((category) => (
            <CategoryCard category={category} key={category.name} />
          ))}
        </div>
      </section>

      <CatalogBrowser apps={featuredApps} categories={categories} />

      <PersonalizedSection
        title="Favorites preview"
        subtitle="Pinned apps that should stay one click away."
        apps={favoriteApps}
      />

      <PersonalizedSection
        title="Recent preview"
        subtitle="Recently opened apps, ready for quick return."
        apps={recentApps}
      />
    </main>
  );
}
