import { notFound } from "next/navigation";
import { HeroSection } from "@/components/college/HeroSection";
import { OverviewSection } from "@/components/college/OverviewSection";
import { StickyTabs } from "@/components/college/StickyTabs";
import { ReviewsSection } from "@/components/college/ReviewsSection";

async function getCollege(slug: string) {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3002"}/api/colleges/${slug}`,
    { cache: "no-store" }
  );

  if (!res.ok) {
    return null;
  }

  const json = await res.json();
  return json.data;
}

export default async function CollegePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const college = await getCollege(slug);

  if (!college) {
    notFound();
  }

  return (
    <div className="min-h-screen">
      <HeroSection college={college} />
      <StickyTabs />
      <div className="container mx-auto px-4 md:px-8 py-8 space-y-12">
        <OverviewSection college={college} />
        <ReviewsSection
          reviews={college.reviews || []}
          averageRating={college.rating || 0}
          totalReviews={college.totalReviews || 0}
        />
      </div>
    </div>
  );
}
