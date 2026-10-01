import { AppListing } from "./mock-data";
import { prisma } from "./prisma";
import { getCatalogApps } from "./catalog-data";

function canUseDatabase() {
  return Boolean(process.env.DATABASE_URL);
}

export async function getFavoriteApps(userId: string): Promise<AppListing[]> {
  if (!canUseDatabase()) return [];
  try {
    const favorites = await prisma.favorite.findMany({
      where: { userId },
      include: { app: { include: { category: true } } },
      orderBy: { createdAt: "desc" }
    });
    return favorites.map(({ app }) => ({
      slug: app.slug, name: app.name, category: app.category.name,
      url: app.officialUrl, description: app.description ?? ""
    }));
  } catch { return []; }
}

export async function getFavoriteSlugs(userId: string): Promise<string[]> {
  if (!canUseDatabase()) return [];
  try {
    const favorites = await prisma.favorite.findMany({ where: { userId }, select: { app: { select: { slug: true } } } });
    return favorites.map((favorite) => favorite.app.slug);
  } catch { return []; }
}

export async function getRecentApps(userId: string, limit = 6): Promise<AppListing[]> {
  if (!canUseDatabase()) return [];
  try {
    const visits = await prisma.recentVisit.findMany({
      where: { userId }, include: { app: { include: { category: true } } },
      orderBy: { visitedAt: "desc" }, take: limit
    });
    const unique = new Map<string, AppListing>();
    for (const { app } of visits) {
      if (!unique.has(app.slug)) unique.set(app.slug, {
        slug: app.slug, name: app.name, category: app.category.name,
        url: app.officialUrl, description: app.description ?? ""
      });
    }
    return [...unique.values()];
  } catch { return []; }
}

export async function getWorkspaceStats(userId: string) {
  if (!canUseDatabase()) return { favorites: 0, launches: 0, catalog: (await getCatalogApps()).length };
  try {
    const [favorites, launches, catalog] = await Promise.all([
      prisma.favorite.count({ where: { userId } }),
      prisma.recentVisit.count({ where: { userId } }),
      prisma.app.count({ where: { isActive: true } })
    ]);
    return { favorites, launches, catalog };
  } catch { return { favorites: 0, launches: 0, catalog: (await getCatalogApps()).length }; }
}
