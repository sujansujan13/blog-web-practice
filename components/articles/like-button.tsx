"use client";

import { Bookmark, Share2, ThumbsUp } from "lucide-react";
import React, { useOptimistic, useTransition } from "react";
import { Button } from "../ui/button";
import { LikeServerAction } from "@/actions/like-action";
import { Like } from "@prisma/client";

type LikeButtonProps = {
  articleId: string;
  likes: Like[];
  isLiked: boolean;
};

export default function LikeButton({
  isLiked,
  likes,
  articleId,
}: LikeButtonProps) {
  // when the user clicks the like button, we need to show the like button behaviour immediately not like fetching from database and showing it, so we useOptimistic react hook
  const [optimisticLikes, setOptimisticLikes] = useOptimistic(likes.length);
  // Adding an optimistic state for the like status
  const [optimisticIsLiked, setOptimisticIsLiked] = useOptimistic(isLiked);
  // ui state changes, so useTransition hook
  // !!!WHAT is useTransition
  const [_, startTransition] = useTransition();

  const handleLikeDisLike = async () => {
    // 1. Update UI optimistically and immediately
    startTransition(() => {
      setOptimisticLikes(
        optimisticIsLiked ? optimisticLikes - 1 : optimisticLikes + 1,
      );
      setOptimisticIsLiked(!optimisticIsLiked);
    });

    // 2. Trigger the Server Action in the background without awaiting it
    LikeServerAction(articleId).catch((error) => {
      console.error("Failed to like the article:", error);
      // Optional: If you want to revert the UI on failure, you can trigger a state reset here
    });
  };

  return (
    <div className="flex gap-4 text-gray-200">
      {/* Changed from <form> and type="submit" to a standard clickable button */}
      <Button
        type="button"
        onClick={handleLikeDisLike}
        variant={"ghost"}
        className="gap-2 transition-all duration-200"
      >
        <ThumbsUp
          fill={optimisticIsLiked ? "currentColor" : "none"}
          className={`transition-colors ${
            optimisticIsLiked ? "text-primary" : "text-muted-foreground"
          }`}
        />
        {optimisticLikes}
      </Button>

      <Button variant={"ghost"} className="gap-2">
        <Bookmark />
      </Button>

      <Button variant={"ghost"}>
        <Share2 />
      </Button>
    </div>
  );
}
// "use client";
// import { Bookmark, Share2, ThumbsUp } from "lucide-react";
// import React, { useOptimistic, useTransition } from "react";
// import { Button } from "../ui/button";
// import { LikeServerAction } from "@/actions/like-action";
// import { Like } from "@prisma/client";

// type LikeButtonProps = {
//   articleId: string;
//   likes: Like[]; // array of likes
//   isLiked: boolean;
// };
// export default function LikeButton({
//   isLiked,
//   likes,
//   articleId,
// }: LikeButtonProps) {
//   // when the user clicks the like button, we need to show the like button behaviour immediately not like fetching from database and showing it, so we useOptimistic react hook
//   const [optimisticLikes, setOptimisticLikes] = useOptimistic(likes.length);

//   // Adding an optimistic state for the like status
//   const [optimisticIsLiked, setOptimisticIsLiked] = useOptimistic(isLiked);
//   // ui state changes, so useTransition hook
//   const [isPending, startTranstion] = useTransition();

//   const handleLikeDisLike = async () => {
//     startTranstion(async () => {
//       setOptimisticLikes(isLiked ? optimisticLikes - 1 : optimisticLikes + 1); // for optimistic UI
//       setOptimisticIsLiked(!optimisticIsLiked);
//       // calling the server action
//       await LikeServerAction(articleId);
//     });
//   };
//   return (
//     <div className="flex gap-4 text-gray-200 ">
//       <form action={handleLikeDisLike}>
//         <Button
//           disabled={isPending}
//           type="submit"
//           variant={"ghost"}
//           className="gap-2 transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed"
//           onClick={handleLikeDisLike}
//         >
//           <ThumbsUp
//             // Passing fill as a property natively overrides Lucide's default "none"
//             fill={optimisticIsLiked ? "currentColor" : "none"}
//             className={`transition-colors ${
//               optimisticIsLiked ? "text-primary" : "text-muted-foreground"
//             }`}
//           />
//           {optimisticLikes}
//         </Button>
//       </form>
//       <Button variant={"ghost"} className="gap-2">
//         <Bookmark />
//       </Button>
//       <Button variant={"ghost"}>
//         <Share2 />
//       </Button>
//     </div>
//   );
// }
