import React from "react";

const skeletonBase = "animate-pulse rounded-xl bg-zinc-800/80";

export default function Loading() {
  return (
    <div className="w-full max-w-4xl md:max-w-5xl mx-auto py-12 px-6 md:px-12 text-zinc-200">
      {/* Category Placeholder */}
      <div className={`${skeletonBase} h-3 md:h-4 w-20 md:w-28 mb-4`} />

      {/* Title Placeholder */}
      <div className={`${skeletonBase} h-10 md:h-14 w-11/12 md:w-4/5 mb-8`} />

      {/* Author Profile and Date Placeholder */}
      <div className="flex items-center gap-4 md:gap-5 mb-10 md:mb-12">
        <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-zinc-800/80 animate-pulse" />
        <div className="flex flex-col gap-2 md:gap-3">
          <div className={`${skeletonBase} h-4 md:h-5 w-32 md:w-40`} />
          <div className={`${skeletonBase} h-3 md:h-4 w-48 md:w-60`} />
        </div>
      </div>

      {/* Article Content Body Placeholder */}
      <div className="space-y-4 md:space-y-5 mb-10 md:mb-12">
        <div className={`${skeletonBase} h-4 md:h-5 w-full`} />
        <div className={`${skeletonBase} h-4 md:h-5 w-11/12`} />
        <div className={`${skeletonBase} h-4 md:h-5 w-4/5`} />

        <div
          className={`${skeletonBase} h-6 md:h-8 w-2/3 mt-6 md:mt-8 mb-3 md:mb-4`}
        />
        <div className={`${skeletonBase} h-4 md:h-5 w-full`} />
        <div className={`${skeletonBase} h-4 md:h-5 w-10/12`} />
        <div className={`${skeletonBase} h-4 md:h-5 w-3/4`} />
      </div>

      {/* Like, Bookmark, Share Buttons Placeholder */}
      <div className="flex gap-4 md:gap-5 mb-8 md:mb-10">
        <div className={`${skeletonBase} h-9 md:h-11 w-16 md:w-20`} />
        <div className={`${skeletonBase} h-9 md:h-11 w-10 md:w-12`} />
        <div className={`${skeletonBase} h-9 md:h-11 w-10 md:w-12`} />
      </div>

      <hr className="border-zinc-800/50 my-6 md:my-8" />

      {/* Comment Form Placeholder */}
      <div className="space-y-3 md:space-y-4 mt-6 md:mt-8">
        <div className={`${skeletonBase} h-24 md:h-32 w-full`} />
        <div className={`${skeletonBase} h-9 md:h-11 w-24 md:w-32 ml-auto`} />
      </div>

      {/* Example Existing Comment Placeholder */}
      <div className="mt-10 md:mt-12 flex items-start gap-4">
        <div className="w-9 h-9 md:w-10 md:h-10 rounded-full bg-zinc-800/80 animate-pulse" />
        <div className="flex-1 space-y-2 md:space-y-3">
          <div className={`${skeletonBase} h-4 w-36 md:w-48`} />
          <div className={`${skeletonBase} h-3 w-24 md:w-32`} />
          <div className={`${skeletonBase} h-6 md:h-7 w-full mt-2`} />
        </div>
      </div>
    </div>
  );
}
