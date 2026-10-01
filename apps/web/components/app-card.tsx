import { AppListing } from "../lib/mock-data";
import { FavoriteButton } from "./favorite-button";

type AppCardProps = { app: AppListing; isFavorite?: boolean; canSave?: boolean };

export function AppCard({ app, isFavorite = false, canSave = false }: AppCardProps) {
  return (
    <article className="card app-card">
      <div className="app-card-topline">
        <p className="card-kicker">{app.category}</p>
        {canSave ? <FavoriteButton slug={app.slug} isFavorite={isFavorite} /> : null}
      </div>
      <div>
        <h3>{app.name}</h3>
        <p>{app.description}</p>
      </div>
      <a className="card-link" href={`/go/${app.slug}`}>
        Launch <span aria-hidden="true">↗</span>
      </a>
    </article>
  );
}
