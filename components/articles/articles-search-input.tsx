"use client";
import { Search } from "lucide-react";
import React from "react";
import { Input } from "../ui/input";
import { useSearchParams } from "next/navigation";

export default function ArticlesSearchInput() {
  const searchParams = useSearchParams();
  return (
    <form className="w-full max-w-md mx-auto px-4 md:px-0">
      <div className="relative ">
        {/* imp:top:1/2 */}
        {/* Absolute, vertically centered container for the icon */}
        <div className="absolute left-3 md:top-2.5  inset-y-0 flex items-center pointer-events-none">
          <Search className="w-5 h-5 text-muted-foreground" />
        </div>
        <Input
          type="search"
          // WHAT: when the user types in the search input, we want to update the URL with the search query, so we can use the useSearchParams hook from next/navigation to get the current search params and set the default value of the input to the current search query, so when the user refreshes the page, the search query is still there
          defaultValue={searchParams.get("search") || ""}
          name="search"
          placeholder="Search Articles..."
          className="w-full pl-10 pr-4 md:py-6 text-sm md:text-lg"
        />
      </div>
    </form>
  );
}
