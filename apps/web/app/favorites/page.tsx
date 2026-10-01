import { redirect } from "next/navigation";
import { PersonalizedSection } from "../../components/personalized-section";
import { getAppSession } from "../../lib/auth-options";
import { getFavoriteApps, getFavoriteSlugs } from "../../lib/user-data";

export default async function FavoritesPage() {
  const session = await getAppSession();
  if (!session) redirect("/signin?callbackUrl=/favorites");
  const [apps, slugs] = await Promise.all([getFavoriteApps(session.user.id), getFavoriteSlugs(session.user.id)]);
  return <main className="page-shell"><section className="workspace-hero compact"><div><span className="eyebrow">Saved services</span><h1>Your reliable shortcuts.</h1><p>Keep the tools and platforms you use most close to hand.</p></div></section><PersonalizedSection title="Your saved list" subtitle="A focused launchpad built around your day." apps={apps} favoriteSlugs={slugs} canSave emptyMessage="Use Save on any catalog card to build your list." /></main>;
}
