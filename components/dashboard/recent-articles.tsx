import React from "react";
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

const RecentArticles = () => {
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
              <TableRow>
                {" "}
                <TableCell>Title</TableCell>
                <TableCell>
                  <Badge
                    variant={"secondary"}
                    className="rounded-full text-green-800 bg-green-100"
                  >
                    Published
                  </Badge>
                </TableCell>
                <TableCell>2</TableCell>
                <TableCell>23 Dec</TableCell>
                <TableCell>
                  <div className="flex flex-wrap ">
                    <Link href={`/dashboard/articles/${123}/edit`}>
                      <Button variant={"secondary"} size={"sm"}>
                        Edit
                      </Button>
                    </Link>

                    <DeleteButton />
                  </div>
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
};

export default RecentArticles;

// created delete button separately as we need a transition as it takes time to delete an article so it shows loading state
const DeleteButton = () => {
  return (
    <form action="">
      <Button variant={"destructive"} size={"sm"}>
        Delete
      </Button>
    </form>
  );
};
