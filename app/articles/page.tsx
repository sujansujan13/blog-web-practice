import AllArticlesPage from "@/components/articles/all-articles-page";
import ArticlesSearchInput from "@/components/articles/articles-search-input";
import { Button } from "@/components/ui/button";
import React from "react";

const page = () => {
  return (
    <div className="min-h-screen bg-background ">
      <div className="container mx-auto px-4 md:px-8 py-12 sm:px-6 lg:text-5xl space-y-6">
        {/* header */}
        <div className="flex flex-col items-center justify-center space-y-2">
          <h1 className="text-4xl sm:text-5xl font-bold">All Articles</h1>
          <ArticlesSearchInput />
        </div>
        {/* All Artciles Card */}
        <AllArticlesPage />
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
