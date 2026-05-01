// server action
"use server";

import { redirect } from "next/navigation";

export const SearchAction = async (formData: FormData) => {
  // This extracts the value from the input field that has name="search" from the submitted form data.
  const searchText = formData.get("search");
  if (typeof searchText !== "string" || !searchText) {
    redirect("/");
  }
  // If the search term exists, this line redirects the user to the /articles page and adds the search term as a query parameter in the URL bar (e.g., /articles?search=javascript).
  redirect(`/articles?search=${searchText}`);
};
