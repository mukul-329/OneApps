import Link from "next/link";
import { AppCard } from "../components/app-card";
import { CategoryCard } from "../components/category-card";
import { getCatalogApps, getCatalogCategories } from "../lib/catalog-data";

export default async function HomePage() {
  const [categories, apps] = await Promise.all([getCatalogCategories(), getCatalogApps()]);
  return <main className="page-shell"><section className="workspace-hero landing-hero"><div><span className="eyebrow">A calmer way to launch</span><h1>Your online life, organized around how you work.</h1><p>OneApps is a personal directory for trusted services—music, media, food, travel, shopping, and more—without the noise of dozens of bookmarks.</p><div className="hero-actions"><Link className="primary-button" href="/dashboard">Open workspace</Link><a className="secondary-button" href="#directory">Browse directory</a></div></div><div className="hero-side-note"><span>Built around trust</span><strong>Every destination opens its official website.</strong><p>Your saved services and activity stay tied to your workspace.</p></div></section>
  <section className="section-block"><div className="section-heading"><span>Browse by context</span><h2>A directory that follows your day, not an app store.</h2></div><div className="grid categories-grid">{categories.slice(0, 4).map((category) => <CategoryCard category={category} key={category.slug} />)}</div></section>
  <section className="section-block" id="directory"><div className="section-heading"><span>Popular services</span><h2>Start with a few reliable destinations.</h2></div><div className="grid apps-grid">{apps.slice(0, 3).map((app) => <AppCard app={app} key={app.slug} />)}</div></section>
  </main>;
}
