import { AppListing } from "../lib/mock-data";

type AppCardProps = {
  app: AppListing;
};

export function AppCard({ app }: AppCardProps) {
  return (
    <article className="card app-card">
      <div>
        <p className="card-kicker">{app.category}</p>
        <h3>{app.name}</h3>
        <p>{app.description}</p>
      </div>
      <a className="card-link" href={`/go/${app.slug}`}>
        Open Official Site
      </a>
    </article>
  );
}
