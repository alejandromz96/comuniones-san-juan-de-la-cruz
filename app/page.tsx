import { HomePageClient } from "@/components/communions/home-page-client";
import { getCommunions } from "@/lib/communion-service";

export default async function HomePage() {
  const communions = await getCommunions();
  return <HomePageClient initialCommunions={communions} />;
}
