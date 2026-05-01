"use client";
import { Search } from "lucide-react";
import React from "react";
import { Input } from "@/components/ui/input";
import { SearchAction } from "@/actions/search";
import { useSearchParams } from "next/navigation";

export default function SearchInput() {
  const searchParams = useSearchParams();
  return (
    <form action={SearchAction} className="hidden lg:flex">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          type="search"
          name="search"
          placeholder="Search Articles..."
          defaultValue={searchParams.get("search") || ""}
          className="pl-10 w-48 focus-visible:ring-1 "
        />
      </div>
    </form>
  );
}
