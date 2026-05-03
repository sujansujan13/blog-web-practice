import Link from "next/link";
import React from "react";
import { Button } from "../ui/button";
import { Clock, FileText, MessageCircle, PlusCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import RecentArticles from "./recent-articles";
import { prisma } from "@/prisma/prisma";

export default async function BlogDashboard() {
  // This code is a high-performance database query pattern used to fetch multiple, unrelated pieces of data from your Neon/Prisma database at the exact same time.
  // CodeBase/fetchingDatafromPrisma.ts
  // Array Destructuring.
  const [articles, totalComments] = await Promise.all([
    prisma.articles.findMany({
      orderBy: { createdAt: "desc" },
      include: {
        comments: true,
        author: {
          select: {
            name: true,
            email: true,
            imageUrl: true,
          },
        },
      },
    }),
    prisma.comment.count(),
  ]);
  return (
    <main className="max-w-full flex-1 p-4 md:p-8 space-y-7 ">
      <div className="flex items-center justify-between ">
        <div>
          <h1 className="text-xl md:text-2xl   font-bold">Blog Dashboard</h1>
          <p className="text-sm ">Manage your content and analytics</p>
        </div>
        <Link href={"/dashboard/articles/create"}>
          <Button className="md:p-5">
            <PlusCircle />
            New Article
          </Button>
        </Link>
      </div>
      {/* quick stats */}
      <div className="grid gap-4 md:grid-cols-3 mb-8 ">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 p-4 pb-0 ">
            <CardTitle className="text-sm font-bold">Total Articles</CardTitle>
            <FileText className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent className="p-4 pt-2">
            <div className="text-3xl font-bold">{articles.length}</div>
            <p className="text-xs text-muted-foreground mt-1">
              +5 from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 p-4 pb-0">
            <CardTitle className="text-sm font-medium">
              Total Comments
            </CardTitle>
            <MessageCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent className="p-4 pt-2">
            <div className="text-3xl font-bold">{totalComments}</div>
            <p className="text-xs text-muted-foreground mt-1">
              12 awaiting moderation
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between  space-y-0 p-4 pb-0">
            <CardTitle className="text-sm font-medium">
              Avg. Reading Time
            </CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent className="p-4 pt-2">
            <div className="text-3xl font-bold">4.2m</div>
            <p className="text-xs text-muted-foreground mt-1">
              +0.8m from last month
            </p>
          </CardContent>
        </Card>
      </div>

      <RecentArticles articles={articles} />
    </main>
  );
}
