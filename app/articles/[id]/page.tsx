import ArticleDetailPage from "@/components/articles/article-detail-page";
import { prisma } from "@/prisma/prisma";
import React from "react";

// DIFFicult
type DetailType = {
  params: Promise<{ id: string }>;
};
export default async function page({ params }: DetailType) {
  // WHAT,WHY
  const id = (await params).id;
  const article = await prisma.articles.findUnique({
    where: { id },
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
  if (!article) {
    return <h1>Article Not Found</h1>;
  }
  return (
    <div>
      <ArticleDetailPage article={article} />
    </div>
  );
}
