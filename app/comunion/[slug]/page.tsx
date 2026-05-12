import { CommunionPageClient } from "@/components/communions/communion-page-client";
import { getCommunionDetail } from "@/lib/communion-detail";
import { communions, getCommunionBySlug } from "@/lib/communions";

type CommunionPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function CommunionPage({ params }: CommunionPageProps) {
  const { slug } = await params;
  const communion = getCommunionBySlug(slug);
  const detail = getCommunionDetail(slug);

  return (
    <CommunionPageClient
      slug={slug}
      initialCommunion={communion ?? null}
      initialCommunions={communions}
      initialDetail={detail}
    />
  );
}

export function generateStaticParams() {
  return communions.map((communion) => ({
    slug: communion.slug,
  }));
}
