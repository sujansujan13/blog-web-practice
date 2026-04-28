"use server";

import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import * as z from "zod";

import { v2 as cloudinary, UploadApiResponse } from "cloudinary";
import { error } from "console";
import { prisma } from "@/prisma/prisma";
import { revalidatePath } from "next/cache";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const editArticleSchema = z.object({
  title: z.string().trim().min(3, "Title must be at least 3 characters"),
  category: z.string().min(1, "Please select a category"),
  content: z.string().min(10, "Content is too short"),
});

type FormErrorTypes = {
  errors: {
    title?: string[];
    category?: string[];
    featuredImage?: string[];
    content?: string[];
    formErrors?: string[];
  };
};

export const editArticles = async (
  articleId: string,
  prevState: FormErrorTypes,
  formData: FormData,
): Promise<FormErrorTypes> => {
  // IMPortant: We are using safeParse instead of parse because parse would throw an error and stop the execution if the validation fails, while safeParse returns an object with a success property that we can check to handle errors gracefully without crashing the server.
  const result = editArticleSchema.safeParse({
    title: formData.get("title"),
    category: formData.get("category"),
    content: formData.get("content"),
  });

  if (!result.success) {
    return {
      // By default, a Zod error object looks like a massive nested tree. flatten() simplifies this into a flat object with two main parts:
      // Why the change or deprecated? flatten() loses the "path" information if you have nested objects (e.g., an article with an author object inside it).
      // treeifyError: This maintains the structure of your data while making the errors accessible.
      errors: result.error.flatten().fieldErrors,
    };
  }
  // getting userId from clerk to check authentication
  const { userId } = await auth();

  if (!userId) {
    return {
      errors: {
        formErrors: ["You have to login first"],
      },
    };
  }

  const existingArticle = await prisma.articles.findUnique({
    where: { id: articleId },
  });
  if (!existingArticle) {
    return {
      errors: {
        formErrors: ["Article Not Found"],
      },
    };
  }

  // checking if the user exists in our database or not, because there can be a case where user is authenticated but his data is not present in our database, so we will check that too before creating an article
  const existingUser = await prisma.user.findUnique({
    where: { clerkUserId: userId },
  });

  if (!existingUser || existingArticle.authorId !== existingUser.id) {
    return {
      errors: {
        formErrors: ["You are not authenticated to edit this article  "],
      },
    };
  }

  // Image Validation
  let imageUrl = existingArticle.featuredImages;

  const imageFile = formData.get("featuredImage") as File | null;
  if (imageFile && imageFile.name !== "undefined") {
    try {
      const arrayBuffer = await imageFile.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);

      const UploadResponse: UploadApiResponse | undefined = await new Promise(
        (resolve, reject) => {
          const UploadStream = cloudinary.uploader.upload_stream(
            { resource_type: "auto" },
            (error, result) => {
              if (error) {
                reject(error);
              } else {
                resolve(result);
              }
            },
          );
          UploadStream.end(buffer);
        },
      );
      if (UploadResponse?.secure_url) {
        imageUrl = UploadResponse?.secure_url;
      } else {
        return {
          errors: {
            formErrors: ["Unable to upload imagefile"],
          },
        };
      }
    } catch (error) {
      if (error instanceof Error) {
        return {
          errors: {
            formErrors: [error.message],
          },
        };
      } else {
        return {
          errors: { formErrors: ["Error uploading image. Please try again."] },
        };
      }
    }
  }

  // creating article and storing in neon db through prisma
  try {
    await prisma.articles.update({
      where: { id: articleId },
      data: {
        title: result.data.title,
        category: result.data.category,
        content: result.data.content,
        featuredImages: imageUrl,
        // Use the ID from the user found in YOUR database, not the one from Clerk directly. This ensures that the article is correctly associated with the user in your system.
      },
    });
  } catch (error: unknown) {
    if (error instanceof Error) {
      return {
        errors: {
          formErrors: [error.message],
        },
      };
    } else {
      return {
        errors: {
          formErrors: ["Failed to update the article. Please try again."],
        },
      };
    }
  }

  // revalidatePath is like a "Refresh Button" for the server's cache. When you call revalidatePath("/dashboard"), it tells the server to clear the cached version of the "/dashboard" page. The next time someone visits that page, the server will generate a fresh version with the latest data (like the new article you just created). This way, users will see the most up-to-date content without needing to manually refresh their browser. After revalidating, we redirect the user to the dashboard to see their new article.
  revalidatePath("/dashboard");
  redirect("/dashboard");
};
