import AllArticlesPage from "@/components/articles/all-articles-page";
import ArticlesSearchInput from "@/components/articles/articles-search-input";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { fetchArticleByQuery } from "@/lib/fetch-article-by-query";
import Link from "next/link";
import React, { Suspense } from "react";

type SerachType = {
  searchParams: Promise<{ search?: string; page?: string }>;
};

const ITEMS_PER_PAGE = 3;

const page = async ({ searchParams }: SerachType) => {
  // diff: const searchText = (await searchParams).search || "";
  const searchText = (await searchParams).search || "";
  // fetch articles according to the query

  const currentPage = Number((await searchParams).page) || 1;
  const skip = (currentPage - 1) * ITEMS_PER_PAGE;
  const take = ITEMS_PER_PAGE;
  const { articles, total } = await fetchArticleByQuery(searchText, skip, take);
  const totalPages = Math.ceil(total / ITEMS_PER_PAGE);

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
          <AllArticlesPage articles={articles} />
        </Suspense>

        {/* pagination */}
        <div className="flex gap-1 items-center justify-center">
          <Link href={`?search=${searchText}&page=${currentPage - 1}`}>
            <Button disabled={currentPage === 1} variant={"outline"}>
              ← Prev
            </Button>
          </Link>

          {Array.from({ length: totalPages }).map((_, index) => (
            <Link key={index} href={`?search=${searchText}&page=${index + 1}`}>
              <Button
                variant={`${currentPage == index + 1 ? "destructive" : "ghost"}`}
                size={"sm"}
              >
                {index + 1}
              </Button>
            </Link>
          ))}
          <Link href={`?search=${searchText}&page=${currentPage + 1}`}>
            <Button disabled={currentPage === totalPages} variant={"outline"}>
              Next →
            </Button>
          </Link>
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
