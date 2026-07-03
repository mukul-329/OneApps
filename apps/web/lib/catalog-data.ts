import { prisma } from "./prisma";
import {
  AppListing,
  Category,
  categories as mockCategories,
  featuredApps as mockApps
} from "./mock-data";

function canUseDatabase() {
  return Boolean(process.env.DATABASE_URL);
}

function mapCategory(category: {
  slug: string;
  name: string;
  description: string | null;
}): Category {
  return {
    slug: category.slug,
    name: category.name,
    description: category.description ?? ""
  };
}

function mapApp(app: {
  slug: string;
  name: string;
  description: string | null;
  officialUrl: string;
  category: { name: string };
}): AppListing {
  return {
    slug: app.slug,
    name: app.name,
    category: app.category.name,
    url: app.officialUrl,
    description: app.description ?? ""
  };
}

export async function getCatalogCategories(): Promise<Category[]> {
  if (!canUseDatabase()) {
    return mockCategories;
  }

  try {
    const dbCategories = await prisma.category.findMany({
      orderBy: { name: "asc" }
    });

    if (dbCategories.length === 0) {
      return mockCategories;
    }

    return dbCategories.map(mapCategory);
  } catch {
    return mockCategories;
  }
}

export async function getCatalogApps(): Promise<AppListing[]> {
  if (!canUseDatabase()) {
    return mockApps;
  }

  try {
    const dbApps = await prisma.app.findMany({
      where: { isActive: true },
      include: { category: true },
      orderBy: { name: "asc" }
    });

    if (dbApps.length === 0) {
      return mockApps;
    }

    return dbApps.map(mapApp);
  } catch {
    return mockApps;
  }
}

export async function getCatalogAppBySlug(slug: string): Promise<AppListing | null> {
  if (!canUseDatabase()) {
    return mockApps.find((app) => app.slug === slug) ?? null;
  }

  try {
    const dbApp = await prisma.app.findUnique({
      where: { slug },
      include: { category: true }
    });

    if (!dbApp || !dbApp.isActive) {
      return mockApps.find((app) => app.slug === slug) ?? null;
    }

    return mapApp(dbApp);
  } catch {
    return mockApps.find((app) => app.slug === slug) ?? null;
  }
}

export async function getAdminCatalogSnapshot() {
  if (!canUseDatabase()) {
    return {
      categories: mockCategories.map((category) => ({
        id: category.slug,
        slug: category.slug,
        name: category.name,
        description: category.description
      })),
      apps: mockApps.map((app) => ({
        id: app.slug,
        slug: app.slug,
        name: app.name,
        description: app.description,
        officialUrl: app.url,
        isActive: true,
        categoryName: app.category
      })),
      source: "mock"
    };
  }

  try {
    const [dbCategories, dbApps] = await Promise.all([
      prisma.category.findMany({
        orderBy: { name: "asc" }
      }),
      prisma.app.findMany({
        include: { category: true },
        orderBy: { name: "asc" }
      })
    ]);

    return {
      categories: dbCategories.map((category) => ({
        id: category.id,
        slug: category.slug,
        name: category.name,
        description: category.description ?? ""
      })),
      apps: dbApps.map((app) => ({
        id: app.id,
        slug: app.slug,
        name: app.name,
        description: app.description ?? "",
        officialUrl: app.officialUrl,
        isActive: app.isActive,
        categoryName: app.category.name
      })),
      source: dbCategories.length > 0 || dbApps.length > 0 ? "database" : "mock"
    };
  } catch {
    return {
      categories: mockCategories.map((category) => ({
        id: category.slug,
        slug: category.slug,
        name: category.name,
        description: category.description
      })),
      apps: mockApps.map((app) => ({
        id: app.slug,
        slug: app.slug,
        name: app.name,
        description: app.description,
        officialUrl: app.url,
        isActive: true,
        categoryName: app.category
      })),
      source: "mock"
    };
  }
}
