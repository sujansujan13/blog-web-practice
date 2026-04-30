import React from "react";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";

export default function CommentList() {
  return (
    <div className="space-y-8 border-b pb-5 ">
      <div className="flex items-center gap-4">
        <Avatar className="w-10 h-10">
          <AvatarImage src={""} />
          <AvatarFallback>CN</AvatarFallback>
        </Avatar>
        <div className="flex-1">
          {/* name and date */}
          <div className="flex items-center gap-2">
            <h1 className="font-medium text-foreground">Ishwor Pandey</h1>
            <span className="text-sm">Feb 15, 2026</span>
          </div>
          <p className="text-muted-foreground">Very nice article</p>
        </div>
      </div>
    </div>
  );
}
