"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "../../lib/prisma";

function toSlug(value: string) {
  return value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export async function createCategory(formData: FormData) {
  const name = String(formData.get("name") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();

  if (!name) {
    return;
  }

  await prisma.category.upsert({
    where: { slug: toSlug(name) },
    update: {
      name,
      description
    },
    create: {
      name,
      slug: toSlug(name),
      description
    }
  });

  revalidatePath("/admin");
  revalidatePath("/dashboard");
}

export async function createAppListing(formData: FormData) {
  const name = String(formData.get("name") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();
  const officialUrl = String(formData.get("officialUrl") ?? "").trim();
  const categoryId = String(formData.get("categoryId") ?? "").trim();

  if (!name || !officialUrl || !categoryId) {
    return;
  }

  await prisma.app.upsert({
    where: { slug: toSlug(name) },
    update: {
      name,
      description,
      officialUrl,
      categoryId,
      isActive: true
    },
    create: {
      name,
      slug: toSlug(name),
      description,
      officialUrl,
      categoryId,
      isActive: true
    }
  });

  revalidatePath("/admin");
  revalidatePath("/dashboard");
}
