import { redirect } from "next/navigation";
import { getAppSession } from "../../../lib/auth-options";
import { getCatalogAppBySlug } from "../../../lib/catalog-data";
import { prisma } from "../../../lib/prisma";

export async function GET(_request: Request, { params }: { params: { slug: string } }): Promise<Response> {
  const selectedApp = await getCatalogAppBySlug(params.slug);
  if (!selectedApp) return new Response("Service not found", { status: 404 });

  const session = await getAppSession();
  if (process.env.DATABASE_URL) {
    try {
      const app = await prisma.app.findUnique({ where: { slug: params.slug }, select: { id: true, categoryId: true } });
      if (app) {
        await prisma.clickEvent.create({ data: { userId: session?.user.id || null, appId: app.id, categoryId: app.categoryId } });
        if (session?.user.id) await prisma.recentVisit.create({ data: { userId: session.user.id, appId: app.id } });
      }
    } catch {
      // A redirect must never be blocked by optional activity telemetry.
    }
  }
  redirect(selectedApp.url);
}
