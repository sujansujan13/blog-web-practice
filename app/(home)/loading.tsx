import React from "react";

// Common skeleton utility class
const skeletonBase = "animate-pulse rounded bg-zinc-700/50";

export default function Loading() {
  return (
    // Main content area, matching the 2-column layout and purple gradient background
    <main className="min-h-screen bg-zinc-950 p-6 md:p-10 text-white">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* --- Hero Section Skeleton --- */}
        <div className="grid md:grid-cols-2 gap-12 items-center pt-10">
          {/* Left Column (Text & Buttons) */}
          <div className="space-y-6">
            {/* Title Skeleton: "Explore the World Through Words" */}
            <div className={`${skeletonBase} h-12 w-3/4`} />
            <div className={`${skeletonBase} h-12 w-2/3`} />
            <div className={`${skeletonBase} h-12 w-1/2`} />

            {/* Subtitle Skeleton: "Discover insightful articles..." */}
            <div className={`${skeletonBase} h-5 w-full mt-8`} />
            <div className={`${skeletonBase} h-5 w-5/6`} />

            {/* Buttons Skeleton: "Start Reading" & "Explore Topics" */}
            <div className="flex gap-4 pt-6">
              <div className={`${skeletonBase} h-12 w-40 rounded-full`} />
              <div
                className={`${skeletonBase} h-12 w-40 rounded-full border border-zinc-700 bg-zinc-800/20`}
              />
            </div>
          </div>

          {/* Right Column (Image Placeholder) */}
          <div
            className={`${skeletonBase} aspect-square rounded-2xl md:h-120 w-full`}
          />
        </div>

        {/* --- Stats Counter Skeleton --- */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-10 border-t border-zinc-800/60 mt-16">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="space-y-3">
              <div className={`${skeletonBase} h-9 w-24`} />{" "}
              {/* Number (e.g., 1K+) */}
              <div className={`${skeletonBase} h-4 w-32`} />{" "}
              {/* Label (e.g., "Published Articles") */}
            </div>
          ))}
        </div>

        {/* --- Featured Articles Grid Skeleton (Optional, common for homepages) --- */}
        <div className="space-y-6 mt-16">
          <div className={`${skeletonBase} h-8 w-60`} />{" "}
          {/* "Featured Articles" heading */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className={`${skeletonBase} aspect-4/3 rounded-2xl`}
              ></div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
