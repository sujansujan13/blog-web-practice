import EditArticlePage from "@/components/articles/edit-article-page";
import { prisma } from "@/prisma/prisma";
import React from "react";

type paramProps = {
  params: Promise<{ id: string }>;
};

const page = async ({ params }: paramProps) => {
  const id = (await params).id;
  const article = await prisma.articles.findUnique({
    where: { id },
  });
  if (!article) {
    return <p>Article Not Found</p>;
  }
  return (
    <div>
      <EditArticlePage article={article} />
    </div>
  );
};

export default page;
  