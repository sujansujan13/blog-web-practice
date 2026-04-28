"use client";
import React, { startTransition } from "react";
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
import { useFormStatus } from "react-dom";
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
          <div className="w-full overflow-x-auto">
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
                    <TableCell>{article.title}</TableCell>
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
                      <div className="flex flex-wrap gap-1 ">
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
  const { pending } = useFormStatus();
  return (
    <form
      action={() => {
        startTransition(async () => {
          await deleteArticle(articleId);
        });
      }}
    >
      {/* disabled during pending time */}
      <Button disabled={pending} variant={"destructive"} size={"sm"}>
        {pending ? "Loading" : "Delete"}
      </Button>
    </form>
  );
};
