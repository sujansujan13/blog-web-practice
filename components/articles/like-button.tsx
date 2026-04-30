import { Bookmark, Share2, ThumbsUp } from "lucide-react";
import React from "react";
import { Button } from "../ui/button";

export default function LikeButton() {
  return (
    <div className="flex gap-4 text-gray-200 ">
      <form action="">
        <Button type="button" variant={"ghost"} className="gap-2">
          <ThumbsUp />0
        </Button>
      </form>
      <Button variant={"ghost"} className="gap-2">
        <Bookmark />
      </Button>
      <Button variant={"ghost"}>
        <Share2 />
      </Button>
    </div>
  );
}
