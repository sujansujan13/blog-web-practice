"use client";
import { Search } from "lucide-react";
import React from "react";
import { Input } from "../ui/input";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

export default function ArticlesSearchInput() {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();

  const handleSearch = (term: string) => {
    const params = new URLSearchParams(searchParams);

    if (term) {
      params.set("search", term);
    } else {
      params.delete("search");
    }

    // Update URL on the client without a full page reload or server action
    router.push(`${pathname}?${params.toString()}`, { scroll: false });
  };
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
      }}
      className="w-full max-w-md mx-auto px-4 md:px-0"
    >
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
          onChange={(e) => {
            handleSearch(e.target.value);
          }}
          placeholder="Search Articles..."
          className="w-full pl-10 pr-4 md:py-6 text-sm md:text-lg"
        />
      </div>
    </form>
  );
}
