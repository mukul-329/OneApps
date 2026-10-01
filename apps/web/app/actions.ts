"use server";

import { revalidatePath } from "next/cache";
import { getAppSession } from "../lib/auth-options";
import { prisma } from "../lib/prisma";

export async function toggleFavorite(slug: string) {
  const session = await getAppSession();
  if (!session?.user.id || !process.env.DATABASE_URL) return;

  const app = await prisma.app.findUnique({ where: { slug }, select: { id: true } });
  if (!app) return;

  const existing = await prisma.favorite.findUnique({
    where: { userId_appId: { userId: session.user.id, appId: app.id } }
  });

  if (existing) await prisma.favorite.delete({ where: { id: existing.id } });
  else await prisma.favorite.create({ data: { userId: session.user.id, appId: app.id } });

  revalidatePath("/dashboard");
  revalidatePath("/favorites");
}
