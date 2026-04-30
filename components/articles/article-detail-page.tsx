import { Prisma } from "@prisma/client";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import LikeButton from "./like-button";
import CommentList from "../comments /comment-list";

//  difficult
type articleProps = {
  article: Prisma.ArticlesGetPayload<{
    include: {
      author: {
        select: {
          name: true;
          email: true;
          imageUrl: true;
        };
      };
    };
  }>;
};
export default function ArticleDetailPage({ article }: articleProps) {
  return (
    <div className="min-h-screen  bg-background">
      <main className="container mx-auto px-4 py-12 sm:px-6 lg:px-8 ">
        <article className=" max-w-3xl space-y-6">
          {/* article category, header */}
          <header className="space-y-6">
            <div className="space-y-3 ">
              <h3 className="text-sm md:text-[15px] px-3 py-1 text-primary ">
                {article.category}
              </h3>
              <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground ">
                {article.title}
              </h1>
            </div>
            <div className="flex items-center gap-4 text-muted-foreground  ">
              <Avatar className="h-10 w-10">
                <AvatarImage src={article.author.imageUrl as string} />
                <AvatarFallback>CN</AvatarFallback>
              </Avatar>
              <div>
                <h2 className="font-medium text-foreground">
                  {article.author.name}
                </h2>
                <p className="text-sm">
                  {article.createdAt.toDateString()}
                  <span>. 12 min to read</span>
                </p>
              </div>
            </div>
          </header>
          {/* article content */}
          {/* WHAT is dangerouslySetInnerHTML={{ __html: "<h1>Hello</h1> */}
          <section
            className="border-b pb-10 "
            dangerouslySetInnerHTML={{ __html: article.content }}
          />
        </article>
        {/* like buttons and all  */}
        <LikeButton />
        {/* comment list  */}
        <CommentList />
      </main>
    </div>
  );
}
