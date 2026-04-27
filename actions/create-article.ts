// before sending the data to the server or db, we will have to valiadate the formdata as an user can submit an empty article, for this, we use ZOD
// in case of zod, we have to first create a schema (object) of the formdata that zod has to validate
// now store the data coming from frontend (validated) in a variable
// check if there is result or not and set the type of error
// check authentication before submiting
"use server";

import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import * as z from "zod";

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

  redirect("/dashboard");
};
