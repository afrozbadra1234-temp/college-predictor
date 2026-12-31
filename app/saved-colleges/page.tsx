"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { FiBookmark, FiMapPin, FiBarChart2, FiTrendingUp, FiX } from "react-icons/fi";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { removeSavedCollege, useSavedIds } from "@/lib/saved-store";

interface CollegeSummary {
  id: string;
  slug: string;
  name: string;
  type: string;
  city: string;
  state: string;
  nirfRanking: number | null;
  established: number | null;
  rating: number | null;
  avgPackage: number | null;
  highestPackage: number | null;
  placementRate: number | null;
  imageUrl: string | null;
}

// Map slug to local image filename (same mapping as CollegeCard)
const getCollegeImage = (slug: string): string => {
  const imageMap: Record<string, string> = {
    "iit-bombay": "/iitBombay.jpg",
    "iit-delhi": "/iitDelhi.jpg",
    "iit-madras": "/iitMadras.jpg",
    "iit-kanpur": "/iitKanpur.jpg",
    "iit-kharagpur": "/iitKharagpur.JPG",
    "iit-roorkee": "/iitRoorkee.jpg",
    "iit-bhu": "/iitBHU.jpg",
    "iit-gandhinagar": "/iitGandhinagar.jpg",
    "iit-bhubaneswar": "/iitBhubaneswar.jpg",
    "iit-dhanbad": "/iitDhanbad.jpg",
    "iit-dharwad": "/iitDharwad.jpg",
    "iit-bhilai": "/iitBhilai.jpg",
  };
  return imageMap[slug] || "/bg.png";
};

export default function SavedCollegesPage() {
  const savedIds = useSavedIds();
  const [colleges, setColleges] = useState<CollegeSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    const fetchColleges = async () => {
      try {
        setLoading(true);
        setError("");
        const res = await fetch("/api/colleges?limit=100", {
          cache: "no-store",
        });
        const data = await res.json();

        if (!res.ok) {
          throw new Error(data.error || "Failed to fetch colleges");
        }
        if (active) setColleges(data.data || []);
      } catch (err) {
        if (active) {
          setError(err instanceof Error ? err.message : "Something went wrong");
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    fetchColleges();
    return () => {
      active = false;
    };
  }, []);

  // Preserve the order in which the visitor saved colleges.
  const savedColleges = useMemo(() => {
    const byId = new Map(colleges.map((college) => [college.id, college]));
    return savedIds
      .map((id) => byId.get(id))
      .filter((college): college is CollegeSummary => Boolean(college));
  }, [savedIds, colleges]);

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="border-b bg-muted/20 py-12 md:py-16">
        <div className="container mx-auto px-4 md:px-8">
          <div className="max-w-2xl">
            <div className="mb-3 flex items-center gap-2 text-sm font-medium text-muted-foreground">
              <FiBookmark className="h-4 w-4" />
              Your Collection
            </div>
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
              Saved Colleges
            </h1>
            <p className="mt-3 text-muted-foreground">
              Colleges you&apos;ve bookmarked on this device — no account needed.
            </p>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="container mx-auto px-4 py-8 md:px-8">
        {loading ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[...Array(6)].map((_, i) => (
              <Skeleton key={i} className="h-64 w-full rounded-xl" />
            ))}
          </div>
        ) : error ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <p className="text-red-600">{error}</p>
            <Button
              onClick={() => window.location.reload()}
              className="mt-4"
            >
              Try Again
            </Button>
          </div>
        ) : savedColleges.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <FiBookmark className="mb-4 h-16 w-16 text-muted-foreground/40" />
            <h2 className="text-2xl font-semibold">No saved colleges yet</h2>
            <p className="mt-2 text-muted-foreground max-w-md">
              Start exploring and tap the bookmark icon on any college to keep
              track of it here. Saved colleges stay in this browser.
            </p>
            <Button asChild className="mt-6">
              <Link href="/">Explore Colleges</Link>
            </Button>
          </div>
        ) : (
          <>
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-xl font-semibold">
                {savedColleges.length}{" "}
                {savedColleges.length === 1 ? "College" : "Colleges"}
              </h2>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {savedColleges.map((college) => (
                <Card
                  key={college.id}
                  className="group overflow-hidden transition-all hover:shadow-md"
                >
                  <div className="relative h-32 w-full bg-muted overflow-hidden">
                    <Image
                      src={getCollegeImage(college.slug)}
                      alt={college.name}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                    <Button
                      variant="ghost"
                      size="icon"
                      className="absolute top-2 right-2 bg-background/80 backdrop-blur-sm hover:bg-background"
                      onClick={() => removeSavedCollege(college.id)}
                      aria-label={`Remove ${college.name} from saved`}
                    >
                      <FiX className="h-4 w-4" />
                    </Button>
                  </div>

                  <CardHeader className="p-4 pb-2">
                    <h3
                      className="font-semibold text-lg line-clamp-1"
                      title={college.name}
                    >
                      <Link
                        href={`/colleges/${college.slug}`}
                        className="hover:underline"
                      >
                        {college.name}
                      </Link>
                    </h3>
                    <div className="flex items-center text-sm text-muted-foreground mt-1">
                      <FiMapPin className="mr-1 h-3.5 w-3.5" />
                      {college.city}, {college.state}
                    </div>
                  </CardHeader>

                  <CardContent className="p-4 pt-2">
                    <div className="grid grid-cols-2 gap-3 text-sm">
                      {college.nirfRanking && (
                        <div className="flex flex-col">
                          <span className="text-xs text-muted-foreground">
                            NIRF Rank
                          </span>
                          <span className="font-medium flex items-center">
                            <FiBarChart2 className="mr-1 h-3.5 w-3.5 text-primary" />
                            #{college.nirfRanking}
                          </span>
                        </div>
                      )}
                      {college.avgPackage && (
                        <div className="flex flex-col">
                          <span className="text-xs text-muted-foreground">
                            Avg Package
                          </span>
                          <span className="font-medium flex items-center">
                            <FiTrendingUp className="mr-1 h-3.5 w-3.5 text-primary" />
                            ₹{(college.avgPackage / 100000).toFixed(1)}L
                          </span>
                        </div>
                      )}
                    </div>

                    <Button
                      variant="outline"
                      size="sm"
                      className="w-full mt-4"
                      asChild
                    >
                      <Link href={`/colleges/${college.slug}`}>
                        View Details
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </>
        )}
      </section>
    </div>
  );
}
