import { redirect } from "next/navigation";
import { CatalogBrowser } from "../../components/catalog-browser";
import { CategoryCard } from "../../components/category-card";
import { PersonalizedSection } from "../../components/personalized-section";
import { getAppSession } from "../../lib/auth-options";
import { getCatalogApps, getCatalogCategories } from "../../lib/catalog-data";
import { getFavoriteApps, getFavoriteSlugs, getRecentApps, getWorkspaceStats } from "../../lib/user-data";

export default async function DashboardPage() {
  const session = await getAppSession();
  if (!session) redirect("/signin?callbackUrl=/dashboard");

  const [categories, apps, favorites, favoriteSlugs, recents, stats] = await Promise.all([
    getCatalogCategories(), getCatalogApps(), getFavoriteApps(session.user.id),
    getFavoriteSlugs(session.user.id), getRecentApps(session.user.id), getWorkspaceStats(session.user.id)
  ]);

  return <main className="page-shell">
    <section className="workspace-hero">
      <div><span className="eyebrow">Personal workspace</span><h1>Everything you use, ready when you are.</h1><p>Search verified destinations, save the ones that matter, and keep momentum without tab-hopping.</p></div>
      <div className="stats-grid"><div><strong>{stats.catalog}</strong><span>active services</span></div><div><strong>{stats.favorites}</strong><span>saved shortcuts</span></div><div><strong>{stats.launches}</strong><span>recent launches</span></div></div>
    </section>
    <section className="section-block"><div className="section-heading"><span>Collections</span><h2>Find a service by the job you need to do.</h2></div><div className="grid categories-grid">{categories.map((category) => <CategoryCard category={category} key={category.slug} />)}</div></section>
    <CatalogBrowser apps={apps} categories={categories} favoriteSlugs={favoriteSlugs} canSave />
    <PersonalizedSection title="Saved for later" subtitle="Your pinned services, always one step away." apps={favorites} favoriteSlugs={favoriteSlugs} canSave emptyMessage="Save a service from the catalog and it will appear here." />
    <PersonalizedSection title="Continue where you left off" subtitle="The services you launched most recently." apps={recents} favoriteSlugs={favoriteSlugs} canSave emptyMessage="Launch a service from the catalog to build your activity history." />
  </main>;
}
