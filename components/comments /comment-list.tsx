import React from "react";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import type { Prisma } from "@prisma/client";

type commentType = {
  comments: Prisma.CommentGetPayload<{
    include: {
      author: {
        select: {
          name: true;
          email: true;
          imageUrl: true;
        };
      };
    };
  }>[]; // []-->very very important
};

export default async function CommentList({ comments }: commentType) {
  return (
    <div className="space-y-8 max-w-3xl border-b pb-5 ">
      {comments.map((comment) => (
        <div key={comment.id} className="flex items-center gap-4">
          <Avatar className="w-10 h-10">
            <AvatarImage src={comment.author.imageUrl as string} />
            <AvatarFallback>CN</AvatarFallback>
          </Avatar>
          <div className="flex-1">
            {/* name and date */}
            <div className="flex items-center gap-2">
              <h1 className="font-medium text-foreground">
                {comment.author.name}
              </h1>
              <span className="text-sm">
                {comment.createdAt.toDateString()}
              </span>
            </div>
            <p className="text-muted-foreground">{comment.body}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
