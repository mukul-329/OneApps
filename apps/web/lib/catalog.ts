import { getCatalogApps } from "./catalog-data";

export async function getAppsBySlugs(slugs: string[]) {
  const apps = await getCatalogApps();

  return slugs
    .map((slug) => apps.find((app) => app.slug === slug))
    .filter((app) => app !== undefined);
}
