// This codebase contains a database query function used to filter and fetch articles based on a search string.
// The purpose of this function is to act as the database search engine for your blog application. When a user types a search term, this function:
// 1.Searches both the title and the category of the articles in the database.
// 2.Performs the search regardless of capitalization (case-insensitive).
// 3.Pulls in the author's profile details (name, email, and imageUrl) to display alongside the article.
import { prisma } from "@/prisma/prisma";

export const fetchArticleByQuery = async (searchText: string) => {
  return await prisma.articles.findMany({
    // where:condition
    // OR: Checks both conditions inside the array. If the title contains the text OR the category contains the text, the article is returned.
    where: {
      OR: [
        // mode: "insensitive": Ensures that the search ignores capitalization (e.g., searching for "javascript" will successfully find "JavaScript" or "JAVASCRIPT").
        { title: { contains: searchText, mode: "insensitive" } },
        { category: { contains: searchText, mode: "insensitive" } },
      ],
    },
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
};
