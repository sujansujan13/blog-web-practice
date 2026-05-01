// Without using Zod, you can achieve the exact same validation logic by manually checking the data type and length extracted directly from the FormData
// export const createComment = async (formData: FormData) => {
// const body = formData.get("body");
"use server";
import { prisma } from "@/prisma/prisma";
import { auth } from "@clerk/nextjs/server";
import { revalidatePath } from "next/cache";

import { z } from "zod";
// 1. Define as a Zod object schema
const createCommentSchema = z.object({
  body: z.string().min(1),
});
type commentType = {
  errors: {
    body?: string[];
    formErrors?: string[];
  };
};
// WHAT IS
// prevState: commentType,
// Promise<commentType>
export const createComment = async (
  articleId: string,
  prevState: commentType,
  formData: FormData,
): Promise<commentType> => {
  // WHAT is safeParse and why it is used here ?
  const result = createCommentSchema.safeParse({
    body: formData.get("body") as string,
  });
  if (!result.success) {
    return {
      errors: {
        body: result.error.flatten().fieldErrors.body, // Extract specific field array
        formErrors: result.error.flatten().formErrors, // Extract root error array
      },
    };
  }
  // authenticate userId with clerk if not logged in
  const { userId } = await auth();
  if (!userId) {
    return {
      errors: {
        formErrors: ["You will have to login first to post a comment"],
      },
    };
  }
  // authenticate user with prisma using clerk id if not registered
  const existingUser = await prisma.user.findUnique({
    where: { clerkUserId: userId },
  });
  if (!existingUser) {
    return {
      errors: {
        formErrors: ["User Not Found. You have to register your account"],
      },
    };
  }
  try {
    await prisma.comment.create({
      data: {
        body: result.data.body, // body getting from body of result
        authorId: existingUser.id,
        articleId,
      },
    });
  } catch (error) {
    if (error instanceof Error) {
      return {
        errors: {
          formErrors: [error.message],
        },
      };
    } else {
      return {
        errors: {
          formErrors: ["Some internal server error while creating comment"],
        },
      };
    }
  }
  revalidatePath(`/article/${articleId}`);
  return { errors: {} };
};
