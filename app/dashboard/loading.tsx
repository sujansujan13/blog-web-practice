import React from "react";

const skeletonBase = "animate-pulse rounded-xl bg-zinc-800/50";

export default function DashboardLoading() {
  return (
    <div className="space-y-10 w-full">
      {/* Header Skeleton: Title and "New Article" Button */}
      <div className="flex justify-between items-end">
        <div className="space-y-3">
          <div className={`${skeletonBase} h-9 w-56`} />{" "}
          {/* "Blog Dashboard" title */}
          <div className={`${skeletonBase} h-4 w-72`} /> {/* Subtitle text */}
        </div>
        <div className={`${skeletonBase} h-11 w-32 rounded-lg`} />{" "}
        {/* Action Button */}
      </div>

      {/* Stats Cards Row: Total Articles, Comments, Reading Time */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="p-6 rounded-2xl border border-zinc-800 bg-zinc-900/40 space-y-4"
          >
            <div className="flex justify-between items-start">
              <div className={`${skeletonBase} h-4 w-24`} /> {/* Label */}
              <div className={`${skeletonBase} h-5 w-5 rounded-md`} />{" "}
              {/* Icon */}
            </div>
            <div className={`${skeletonBase} h-10 w-16`} /> {/* Big Number */}
            <div className={`${skeletonBase} h-4 w-32`} />{" "}
            {/* Growth percentage */}
          </div>
        ))}
      </div>

      {/* Recent Articles Section */}
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div className={`${skeletonBase} h-7 w-40`} /> {/* Section Title */}
          <div className={`${skeletonBase} h-4 w-16`} /> {/* "View All" link */}
        </div>

        {/* Table Skeleton */}
        <div className="rounded-2xl border border-zinc-800 bg-zinc-900/20 overflow-hidden">
          {/* Table Header Row */}
          <div className="p-4 border-b border-zinc-800 grid grid-cols-5 gap-4">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className={`${skeletonBase} h-4 w-20`} />
            ))}
          </div>

          {/* Table Data Rows */}
          {[1, 2, 3, 4, 5].map((row) => (
            <div
              key={row}
              className="p-6 border-b border-zinc-800/50 grid grid-cols-5 gap-4 items-center"
            >
              {/* Title Column (Spans 2) */}
              <div className={`${skeletonBase} h-5 w-full col-span-2`} />
              {/* Status Badge */}
              <div className={`${skeletonBase} h-6 w-24 rounded-full`} />
              {/* Comments Count */}
              <div className={`${skeletonBase} h-4 w-8`} />
              {/* Actions (Edit/Delete) */}
              <div className="flex gap-2 justify-end">
                <div className={`${skeletonBase} h-8 w-14 rounded-md`} />
                <div className={`${skeletonBase} h-8 w-14 rounded-md`} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
