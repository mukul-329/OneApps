import { redirect } from "next/navigation";
import { AdminForms } from "../../components/admin-forms";
import { getAppSession } from "../../lib/auth-options";
import { getAdminCatalogSnapshot } from "../../lib/catalog-data";

const adminTasks = [
  "Create and edit categories",
  "Add and disable applications",
  "Review click activity",
  "Flag broken or outdated links"
];

export default async function AdminPage() {
  const session = await getAppSession();

  if (!session) {
    redirect("/signin?callbackUrl=/admin");
  }

  if (session.user.role !== "ADMIN") {
    redirect("/dashboard");
  }

  const snapshot = await getAdminCatalogSnapshot();

  return (
    <main className="page-shell">
      <section className="hero compact-hero">
        <div className="hero-copy">
          <span className="eyebrow">Admin Preview</span>
          <h1>Manage the OneApps catalog from one place.</h1>
          <p>
            Manage categories, onboard new application links, and verify whether
            the current catalog is being served from the database or mock fallback.
          </p>
        </div>
        <div className="hero-panel">
          <p className="panel-title">Admin scope</p>
          <ul>
            {adminTasks.map((task) => (
              <li key={task}>{task}</li>
            ))}
          </ul>
          <p className="demo-password">Catalog source: {snapshot.source}</p>
        </div>
      </section>

      <AdminForms
        categories={snapshot.categories.map((category) => ({
          id: category.id,
          name: category.name
        }))}
      />

      <section className="section-block">
        <div className="section-heading">
          <span>Current Catalog</span>
          <h2>Live categories and app listings visible to the platform.</h2>
        </div>
        <div className="grid admin-grid">
          <article className="card admin-list-card">
            <h3>Categories</h3>
            <ul className="admin-list">
              {snapshot.categories.map((category) => (
                <li key={category.id}>
                  <strong>{category.name}</strong>
                  <span>{category.slug}</span>
                </li>
              ))}
            </ul>
          </article>

          <article className="card admin-list-card">
            <h3>Applications</h3>
            <ul className="admin-list">
              {snapshot.apps.map((app) => (
                <li key={app.id}>
                  <strong>{app.name}</strong>
                  <span>
                    {app.categoryName} | {app.isActive ? "Active" : "Disabled"}
                  </span>
                </li>
              ))}
            </ul>
          </article>
        </div>
      </section>
    </main>
  );
}
