import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import Link from "next/link";
import Image from "next/image";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { prisma } from "@/prisma/prisma";
import { fetchArticleByQuery } from "@/lib/fetch-article-by-query";
import { Search } from "lucide-react";

type searchTextprops = {
  searchText: string;
};
export default async function AllArticlesPage({ searchText }: searchTextprops) {
  // fetch articles according to the query
  const articles = await fetchArticleByQuery(searchText);
  // DIFF:articles is an array, i forgot length func, it gave me errors
  if (!articles.length) {
    return <NoSearchResults />;
  }
  return (
    <div className="grid gap-8 sm:grid-col-2 md:grid-cols-3 px-4">
      {articles.map((article) => (
        <Card
          key={article.id}
          className={cn(
            "group relative overflow-hidden transition-all hover:scale-[1.02] ",
            "border border-gray-200/50 dark:border-white/10 ",
            "bg-white dark:bg-gray-900/10 backdrop:blur-lg",
          )}
        >
          <div className="p-6">
            {/* IMP: Dynamic */}
            <Link href={`/articles/${article.id}`}>
              {/* image container */}
              <div className="relative mb-4 h-48 overflow-hidden w-full rounded-xl ">
                <Image
                  src={article.featuredImages}
                  alt="article-image"
                  fill
                  className="object-cover"
                />
              </div>
              {/* author-info */}
              <div className="flex items-center  gap-3 text-sm text-gray-500 dark:text-gray-400">
                <Avatar className="h-8 w-8">
                  <AvatarImage src={article.author.imageUrl || ""} />
                  {/* alternate name for avatar */}
                  <AvatarFallback>CN</AvatarFallback>
                </Avatar>
                <span>{article.author.name}</span>
              </div>
              {/* article title and category */}
              <h3 className="mt-4 text-xl font-semibold text-gray-900 dark:text-white">
                {article.title}
              </h3>
              <p className="mt-2 text-gray-600 dark:text-gray-300">
                {article.category}
              </p>
              {/* article meta info  */}
              <div className="mt-3 flex items-center justify-between text-sm text-gray-500 dark:text-gray-400">
                <span>{article.createdAt.toDateString()}</span>
                <span>{15} min read</span>
              </div>
            </Link>
          </div>
        </Card>
      ))}
    </div>
  );
}

export function NoSearchResults() {
  return (
    <div className="flex flex-col items-center justify-center p-8 text-center">
      {/* Icon */}
      <div className="mb-4 rounded-full bg-muted p-4">
        <Search className="h-8 w-8 text-muted-foreground" />
      </div>

      {/* Title */}
      <h3 className="text-xl font-semibold text-foreground">
        No Results Found
      </h3>

      {/* Description */}
      <p className="mt-2 text-sm text-muted-foreground">
        We could not find any articles matching your search. Try a different
        keyword or phrase.
      </p>
    </div>
  );
}
