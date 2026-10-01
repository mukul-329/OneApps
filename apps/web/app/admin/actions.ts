"use server";

import { revalidatePath } from "next/cache";
import { getAppSession } from "../../lib/auth-options";
import { prisma } from "../../lib/prisma";

function toSlug(value: string) { return value.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, ""); }

async function requireAdmin() {
  const session = await getAppSession();
  if (session?.user.role !== "ADMIN") throw new Error("Unauthorized admin action");
}

function requireOfficialHttpsUrl(value: string) {
  const parsed = new URL(value);
  if (parsed.protocol !== "https:") throw new Error("Only HTTPS destination URLs are allowed.");
  return parsed.toString();
}

export async function createCategory(formData: FormData) {
  await requireAdmin();
  const name = String(formData.get("name") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();
  if (!name || toSlug(name).length < 2) throw new Error("Provide a valid category name.");
  await prisma.category.upsert({ where: { slug: toSlug(name) }, update: { name, description }, create: { name, slug: toSlug(name), description } });
  revalidatePath("/"); revalidatePath("/admin"); revalidatePath("/dashboard");
}

export async function createAppListing(formData: FormData) {
  await requireAdmin();
  const name = String(formData.get("name") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();
  const categoryId = String(formData.get("categoryId") ?? "").trim();
  const officialUrl = requireOfficialHttpsUrl(String(formData.get("officialUrl") ?? "").trim());
  if (!name || !categoryId || toSlug(name).length < 2) throw new Error("Provide a name and category for the service.");
  await prisma.app.upsert({ where: { slug: toSlug(name) }, update: { name, description, officialUrl, categoryId, isActive: true }, create: { name, slug: toSlug(name), description, officialUrl, categoryId, isActive: true } });
  revalidatePath("/"); revalidatePath("/admin"); revalidatePath("/dashboard");
}
