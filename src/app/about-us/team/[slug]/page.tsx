import { Suspense } from "react";
import { redirect } from "next/navigation";

async function LegacyTeamDetailRedirect({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return redirect(`/team/${slug}`);
}

export default function LegacyTeamDetailRedirectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={null}>
      <LegacyTeamDetailRedirect params={params} />
    </Suspense>
  );
}
