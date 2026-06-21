"use client";
import React, { useTransition } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";
import { Badge } from "../ui/badge";
import Link from "next/link";
import { Prisma } from "@prisma/client";
import { deleteArticle } from "@/actions/delete-article";

// This code is using a powerful Prisma utility to create a dynamic TypeScript type. It is basically telling TypeScript: "Look at my database schema, look at my specific query, and generate a type that perfectly matches the data I'm about to receive."
type RecentArticlesProps = {
  articles: Prisma.ArticlesGetPayload<{
    include: {
      comments: true;
      author: {
        select: {
          name: true;
          email: true;
          imageUrl: true;
        };
      };
    };
  }>[];
};

const RecentArticles = ({ articles }: RecentArticlesProps) => {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Recent Articles</CardTitle>
          <Button variant="ghost" size="sm" className="text-muted-foreground">
            View All →
          </Button>
        </div>
      </CardHeader>
      {!articles.length ? (
        <CardContent>
          <p className="text-sm text-muted-foreground">No recent articles.</p>
        </CardContent>
      ) : (
        <CardContent>
          <div className="w-full ">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Title</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Comments</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {articles.map((article) => (
                  <TableRow key={article.id}>
                    {/* to clip the article title on larger screens without causing the table to stretch or scroll horizontally ==>className="max-w-40 md:max-w-50 lg:max-w-62.5 truncate" */}
                    <TableCell className="max-w-40 md:max-w-50 lg:max-w-62.5 truncate">
                      {article.title}
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant={"secondary"}
                        className="rounded-full text-green-800 bg-green-100"
                      >
                        Published
                      </Badge>
                    </TableCell>
                    <TableCell>{article.comments.length}</TableCell>
                    <TableCell>{article.createdAt.toDateString()}</TableCell>
                    <TableCell>
                      <div className="flex lg:flex-row   gap-1 ">
                        <Link href={`/dashboard/articles/${article.id}/edit`}>
                          <Button variant={"secondary"} size={"sm"}>
                            Edit
                          </Button>
                        </Link>

                        <DeleteButton articleId={article.id} />
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      )}
    </Card>
  );
};

export default RecentArticles;

// created delete button separately as we need a transition as it takes time to delete an article so it shows loading state
type deleteprops = {
  articleId: string;
};
const DeleteButton = ({ articleId }: deleteprops) => {
  // useFormStatus is a specialized React Hook provided by React DOM that gives you information about the last form submission of a parent <form>.
  // Think of it as a "spy" that sits inside a button or a sub-component and reports back on whether the form is currently busy sending data to the server.
  // const { pending } = useFormStatus();
  //
  // The useTransition hook is a React tool that helps keep your interface snappy by marking certain tasks as non-urgent.
  // It returns two things:
  // startTransition: A function you wrap around "heavy" state updates (like filtering a massive list or rendering complex components) so they don't block user input.
  // isPending: A boolean (true/false) that tells you if that "heavy" update is still working in the background.

  const [isPending, startTransition] = useTransition();
  return (
    <form
      action={() => {
        startTransition(async () => {
          await deleteArticle(articleId);
        });
      }}
    >
      {/* disabled during pending time */}
      <Button disabled={isPending} variant={"destructive"} size={"sm"}>
        {isPending ? "Loading" : "Delete"}
      </Button>
    </form>
  );
};
