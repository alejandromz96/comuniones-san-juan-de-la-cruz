import { CommunionPageClient } from "@/components/communions/communion-page-client";
import { emptyCommunionDetail } from "@/lib/communion-detail";
import { getCommunionBySlug } from "@/lib/communion-service";

type CommunionPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function CommunionPage({ params }: CommunionPageProps) {
  const { slug } = await params;
  const result = await getCommunionBySlug(slug);

  return (
    <CommunionPageClient
      slug={slug}
      initialCommunion={result?.communion ?? null}
      initialDetail={result?.detail ?? emptyCommunionDetail}
    />
  );
}
