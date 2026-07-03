import { redirect } from "next/navigation";
import { getCatalogAppBySlug } from "../../../lib/catalog-data";

type RouteContext = {
  params: {
    slug: string;
  };
};

export async function GET(
  _request: Request,
  { params }: RouteContext
): Promise<Response> {
  const selectedApp = await getCatalogAppBySlug(params.slug);

  if (!selectedApp) {
    return new Response("App not found", { status: 404 });
  }

  redirect(selectedApp.url);
}
