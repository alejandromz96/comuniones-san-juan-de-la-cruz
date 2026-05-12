import { HomePageClient } from "@/components/communions/home-page-client";
import { communions } from "@/lib/communions";

export default function HomePage() {
  return <HomePageClient initialCommunions={communions} />;
}
