// In this page, we use the created server action to post the data
"use client";
import React, { useActionState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { createComment } from "@/actions/create-comment";

type articleIdType = {
  articleId: string;
};
export default function CommentInput({ articleId }: articleIdType) {
  // WHAT is useActionState
  //  what is bind and why the first value is null
  // is providing { errors: {} } a part of syntax
  const [formState, action, isPending] = useActionState(
    createComment.bind(null, articleId),
    { errors: {} },
  );
  return (
    <form action={action} className="max-w-3xl border-b pb-5">
      <div className="flex items-start gap-4">
        {/* avatar image */}
        <Avatar className="w-9 h-9">
          <AvatarImage src={""} />
          <AvatarFallback>CN</AvatarFallback>
        </Avatar>
        <div className="flex-1 space-y-2 ">
          <Input
            type="text"
            // WHAT is name and what would happen if it wasn't here
            name="body"
            placeholder="Add a Comment"
            className="placeholder:text-sm text-sm "
          />
          {formState.errors.body && (
            <p className="text-red-600 text-sm font-medium">
              {formState.errors.body}
            </p>
          )}

          <div className="flex justify-end">
            <Button
              disabled={isPending}
              type="submit"
              variant={"default"}
              className="uppercase"
            >
              {isPending ? "Loading" : " post comment"}
            </Button>
          </div>
          {formState.errors.formErrors && (
            <div className="p-2 border border-red-600 text-red-400  ">
              {formState.errors.formErrors[0]}
            </div>
          )}
        </div>
      </div>
    </form>
  );
}
