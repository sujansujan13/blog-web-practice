import { Prisma } from "@prisma/client";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import LikeButton from "./like-button";
import CommentList from "../comments /comment-list";
import CommentInput from "../comments /comment-input";
import { prisma } from "@/prisma/prisma";
import { auth } from "@clerk/nextjs/server";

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
export default async function ArticleDetailPage({ article }: articleProps) {
  const comments = await prisma.comment.findMany({
    where: { articleId: article.id },
    include: {
      author: {
        select: {
          name: true,
          email: true,
          imageUrl: true,
        },
      },
    },
  });

  // fetching likes info form prisma for a article
  const likes = await prisma.like.findMany({
    where: { articleId: article.id },
  });
  // extract the info of user who is liking
  const { userId } = await auth();
  const user = await prisma.user.findUnique({
    where: { clerkUserId: userId as string },
  });
  // check if user has already liked the article or not
  // some() returns ture if there is an userid existed already
  const isLiked: boolean = likes.some((likes) => likes.userId === user?.id);
  return (
    <div className="min-h-screen  bg-background ">
      <main className="container mx-auto px-4 py-12 sm:px-6 lg:px-8 space-y-4">
        {/* Wrap the article, like button, and comments in this single centered container */}
        <div className="max-w-4xl mx-auto space-y-8">
          <article className="space-y-6">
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
              className="border-b pb-10 prose prose-invert max-w-none wrap-break-word "
              dangerouslySetInnerHTML={{ __html: article.content }}
            />
          </article>
          {/* like buttons and all  */}
          <LikeButton articleId={article.id} likes={likes} isLiked={isLiked} />
          {/* CommentInput */}
          <CommentInput articleId={article.id} />
          {/* comment list  */}
          <CommentList comments={comments} />
        </div>
      </main>
    </div>
  );
}
