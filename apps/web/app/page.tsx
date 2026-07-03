import { getCatalogApps, getCatalogCategories } from "../lib/catalog-data";
import { AppCard } from "../components/app-card";
import { CategoryCard } from "../components/category-card";

export default async function HomePage() {
  const categories = await getCatalogCategories();
  const featuredApps = await getCatalogApps();

  return (
    <main className="page-shell">
      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow">OneApps Platform</span>
          <h1>Your daily apps, organized in one simple hub.</h1>
          <p>
            Browse category-based listings, save favorites, and launch official
            websites from a clean dashboard built for speed.
          </p>
          <div className="hero-actions">
            <a className="primary-button" href="#featured-apps">
              Explore Apps
            </a>
            <a className="secondary-button" href="/dashboard">
              Open Dashboard
            </a>
          </div>
        </div>
        <div className="hero-panel">
          <p className="panel-title">MVP capabilities</p>
          <ul>
            <li>Category-based app discovery</li>
            <li>Search, favorites, and recent visits</li>
            <li>Admin-managed official links</li>
            <li>DevOps-ready architecture</li>
          </ul>
        </div>
      </section>

      <section className="section-block" id="categories">
        <div className="section-heading">
          <span>Categories</span>
          <h2>Designed to stay focused and easy to use.</h2>
        </div>
        <div className="grid categories-grid">
          {categories.slice(0, 4).map((category) => (
            <CategoryCard category={category} key={category.name} />
          ))}
        </div>
      </section>

      <section className="section-block" id="featured-apps">
        <div className="section-heading">
          <span>Featured apps</span>
          <h2>Official destinations, launched from one dashboard.</h2>
        </div>
        <div className="grid apps-grid">
          {featuredApps.slice(0, 3).map((app) => (
            <AppCard app={app} key={app.slug} />
          ))}
        </div>
      </section>

      <section className="section-block">
        <div className="section-heading">
          <span>Roadmap-ready</span>
          <h2>Built to grow from MVP into a production DevOps project.</h2>
        </div>
        <div className="grid categories-grid">
          <article className="card">
            <h3>Phase 1</h3>
            <p>Catalog, redirect flow, favorites, and admin management.</p>
          </article>
          <article className="card">
            <h3>Phase 2</h3>
            <p>Docker, CI/CD, database migrations, and staging deployment.</p>
          </article>
          <article className="card">
            <h3>Phase 3</h3>
            <p>Terraform, Kubernetes, monitoring, logging, and alerts.</p>
          </article>
          <article className="card">
            <h3>Phase 4</h3>
            <p>Health checks, analytics insights, and partner onboarding flows.</p>
          </article>
        </div>
      </section>
    </main>
  );
}
