"use server";

import { prisma } from "@/prisma/prisma";
import { revalidatePath } from "next/cache";

export const deleteArticle = async (articleID: string) => {
  await prisma.articles.delete({
    where: { id: articleID },
  });
  revalidatePath("/dashboard");
};
