import { AppListing } from "../lib/mock-data";
import { AppCard } from "./app-card";

type PersonalizedSectionProps = {
  title: string;
  subtitle: string;
  apps: AppListing[];
};

export function PersonalizedSection({
  title,
  subtitle,
  apps
}: PersonalizedSectionProps) {
  return (
    <section className="section-block">
      <div className="section-heading">
        <span>{title}</span>
        <h2>{subtitle}</h2>
      </div>

      <div className="grid apps-grid">
        {apps.map((app) => (
          <AppCard app={app} key={app.slug} />
        ))}
      </div>
    </section>
  );
}
