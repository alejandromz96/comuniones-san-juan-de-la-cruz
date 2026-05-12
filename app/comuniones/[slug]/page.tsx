import { redirect } from "next/navigation";

type LegacyCommunionPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function LegacyCommunionPage({ params }: LegacyCommunionPageProps) {
  const { slug } = await params;
  redirect(`/comunion/${slug}`);
}
