import { AppListing } from "../lib/mock-data";
import { AppCard } from "./app-card";

type PersonalizedSectionProps = {
  title: string; subtitle: string; apps: AppListing[]; favoriteSlugs?: string[]; canSave?: boolean; emptyMessage: string;
};

export function PersonalizedSection({ title, subtitle, apps, favoriteSlugs = [], canSave = false, emptyMessage }: PersonalizedSectionProps) {
  return (
    <section className="section-block">
      <div className="section-heading"><span>{title}</span><h2>{subtitle}</h2></div>
      {apps.length ? (
        <div className="grid apps-grid">
          {apps.map((app) => <AppCard app={app} key={app.slug} canSave={canSave} isFavorite={favoriteSlugs.includes(app.slug)} />)}
        </div>
      ) : <div className="empty-state"><strong>Nothing here yet.</strong><p>{emptyMessage}</p></div>}
    </section>
  );
}
