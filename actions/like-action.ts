"use server";

import { prisma } from "@/prisma/prisma";
import { auth } from "@clerk/nextjs/server";
import { revalidatePath } from "next/cache";

export const LikeServerAction = async (
  articleId: string,
): Promise<{ success: boolean; message?: string; isLiked?: boolean }> => {
  try {
    // checking if the user is logged in or not using clerk auth
    const { userId } = await auth();

    // Q: is return necessary here or not
    // using throw ,cause if we use return, we have to state the previous state and all
    if (!userId) {
      throw new Error("You must be logged in to like the article");
    }

    // checking if the user exists in the database
    const existingUser = await prisma.user.findUnique({
      where: { clerkUserId: userId },
    });

    if (!existingUser) {
      throw new Error("The user is not registered in the database");
    }

    // Check for an existing like
    // check if the user has already liked the article and if it is, delete the like and if there isn't create it
    //  WHAT is findFirst
    const existingLike = await prisma.like.findFirst({
      where: { articleId, userId: existingUser.id },
    });

    let isLiked = false;

    // Toggle logic: delete or create
    if (existingLike) {
      // unlike the article
      await prisma.like.delete({
        where: { id: existingLike.id },
      });
      isLiked = false;
    } else {
      // like the article
      await prisma.like.create({
        data: { articleId, userId: existingUser.id },
      });
      isLiked = true;
    }

    // Refresh the article page to reflect the new state
    revalidatePath(`/articles/${articleId}`);

    return {
      success: true,
      message: isLiked ? "Article liked" : "Article unliked",
      isLiked,
    };
  } catch (error: any) {
    console.error("Error toggling like:", error);
    return {
      success: false,
      message: error.message || "An unexpected error occurred",
    };
  }
};
