// before sending the data to the server or db, we will have to valiadate the formdata as an user can submit an empty article, for this, we use ZOD
// in case of zod, we have to first create a schema (object) of the formdata that zod has to validate
// now store the data coming from frontend (validated) in a variable
// check if there is result or not and set the type of error
// check authentication before submiting
"use server";

import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import * as z from "zod";

import { v2 as cloudinary, UploadApiResponse } from "cloudinary";
import { error } from "console";
import { prisma } from "@/prisma/prisma";

cloudinary.config({
  cloud_name: "Process.env.",
  api_key: "my_key",
  api_secret: "my_secret",
});

const createArticleSchema = z.object({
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

// server-side action, so async and await
export const createArticles = async (
  prevState: FormErrorTypes,
  formData: FormData,
): Promise<FormErrorTypes> => {
  const result = createArticleSchema.safeParse({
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

  const existingUser = await prisma.user.findUnique({
    where: { clerkUserId: userId },
  });

  if (!existingUser) {
    return {
      errors: {
        formErrors: ["user not found, please try again later"],
      },
    };
  }

  // Image Validation
  const imageFile = formData.get("featuredImage") as File | null;

  if (!imageFile || imageFile.name === "undefined") {
    return {
      errors: {
        featuredImage: ["Image File is required"],
      },
    };
  }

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

  const imageUrl = UploadResponse?.secure_url;

  if (!imageUrl) {
    return {
      errors: {
        featuredImage: ["Failed to upload image"],
      },
    };
  }

  // creating article and storing in neon db through prisma
  try {
    await prisma.articles.create({
      data: {
        title: result.data.title,
        category: result.data.category,
        content: result.data.content,
        featuredImages: imageUrl,
        authorId: userId,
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
          formErrors: ["some internal error occured"],
        },
      };
    }
  }

  redirect("/dashboard");
};
