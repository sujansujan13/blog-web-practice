import AllArticlesPage from "@/components/articles/all-articles-page";
import ArticlesSearchInput from "@/components/articles/articles-search-input";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import React, { Suspense } from "react";

type SerachType = {
  searchParams: Promise<{ search?: string }>;
};
const page = async ({ searchParams }: SerachType) => {
  // diff: const searchText = (await searchParams).search || "";
  const searchText = (await searchParams).search || "";
  return (
    <div className="min-h-screen bg-background ">
      <div className="container mx-auto px-4 md:px-8 py-12 sm:px-6 lg:text-5xl space-y-6">
        {/* header */}
        <div className="flex flex-col items-center justify-center space-y-2">
          <h1 className="text-4xl sm:text-5xl font-bold">All Articles</h1>
          <ArticlesSearchInput />
        </div>
        {/* All Artciles Card */}
        {/* whole page is reloading when anything is searched so, to avoid this, we use suspense here  */}
        <Suspense fallback={<AllArticlesPageSkeleton />}>
          <AllArticlesPage searchText={searchText} />
        </Suspense>

        {/* pagination */}
        <div className="flex gap-1 items-center justify-center">
          <Button variant={"outline"}>← Prev</Button>
          <Button variant={"outline"} size={"sm"}>
            1
          </Button>
          <Button variant={"outline"} size={"sm"}>
            2
          </Button>
          <Button variant={"outline"} size={"sm"}>
            3
          </Button>
          <Button variant={"outline"} size={"sm"}>
            4
          </Button>
          <Button variant={"outline"}>Next →</Button>
        </div>
      </div>
    </div>
  );
};

export default page;

export function AllArticlesPageSkeleton() {
  return (
    <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: 3 }).map((_, index) => (
        <Card
          key={index}
          className="group relative overflow-hidden transition-all hover:shadow-lg"
        >
          <div className="p-6">
            {/* Article Image Skeleton */}
            <Skeleton className="mb-4 h-48 w-full rounded-xl bg-linear-to-br from-purple-100/50 to-blue-100/50 dark:from-purple-900/20 dark:to-blue-900/20" />

            {/* Article Title Skeleton */}
            <Skeleton className="h-6 w-3/4 rounded-lg" />

            {/* Article Category Skeleton */}
            <Skeleton className="mt-2 h-4 w-1/2 rounded-lg" />

            {/* Author & Metadata Skeleton */}
            <div className="mt-6 flex items-center justify-between">
              <div className="flex items-center gap-3">
                {/* Author Avatar Skeleton */}
                <Skeleton className="h-8 w-8 rounded-full" />

                {/* Author Name Skeleton */}
                <Skeleton className="h-4 w-20 rounded-lg " />
              </div>

              {/* Date Skeleton */}
              <Skeleton className="h-4 w-24 rounded-lg " />
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
}
