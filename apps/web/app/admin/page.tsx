import { redirect } from "next/navigation";
import { AdminForms } from "../../components/admin-forms";
import { getAppSession } from "../../lib/auth-options";
import { getAdminCatalogSnapshot } from "../../lib/catalog-data";

export default async function AdminPage() {
  const session = await getAppSession();
  if (!session) redirect("/signin?callbackUrl=/admin");
  if (session.user.role !== "ADMIN") redirect("/dashboard");
  const snapshot = await getAdminCatalogSnapshot();
  return <main className="page-shell"><section className="workspace-hero compact"><div><span className="eyebrow">Directory control</span><h1>Keep destinations accurate and intentional.</h1><p>Add trusted services and curate the collections that members use to navigate their day.</p></div><div className="hero-side-note"><span>Catalog source</span><strong>{snapshot.source === "database" ? "PostgreSQL is connected" : "Showing local fallback data"}</strong><p>Only HTTPS links are accepted by the directory.</p></div></section><AdminForms categories={snapshot.categories.map((category) => ({ id: category.id, name: category.name }))} /><section className="section-block"><div className="section-heading"><span>Directory inventory</span><h2>What members can launch today.</h2></div><div className="grid admin-grid"><article className="card admin-list-card"><h3>Collections</h3><ul className="admin-list">{snapshot.categories.map((category) => <li key={category.id}><strong>{category.name}</strong><span>{category.slug}</span></li>)}</ul></article><article className="card admin-list-card"><h3>Services</h3><ul className="admin-list">{snapshot.apps.map((app) => <li key={app.id}><strong>{app.name}</strong><span>{app.categoryName} · {app.isActive ? "Available" : "Paused"}</span></li>)}</ul></article></div></section></main>;
}
