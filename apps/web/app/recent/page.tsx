import { redirect } from "next/navigation";
import { PersonalizedSection } from "../../components/personalized-section";
import { getAppSession } from "../../lib/auth-options";
import { getFavoriteSlugs, getRecentApps } from "../../lib/user-data";

export default async function RecentPage() {
  const session = await getAppSession();
  if (!session) redirect("/signin?callbackUrl=/recent");
  const [apps, favorites] = await Promise.all([getRecentApps(session.user.id, 20), getFavoriteSlugs(session.user.id)]);
  return <main className="page-shell"><section className="workspace-hero compact"><div><span className="eyebrow">Activity</span><h1>Pick up where you left off.</h1><p>A private, lightweight history of services launched through your workspace.</p></div></section><PersonalizedSection title="Recent launches" subtitle="Your latest destinations, in reverse chronological order." apps={apps} favoriteSlugs={favorites} canSave emptyMessage="Your launch history will appear after you open a catalog service." /></main>;
}
