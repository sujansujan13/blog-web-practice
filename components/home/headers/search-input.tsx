import { Search } from "lucide-react";
import React from "react";
import { Input } from "@/components/ui/input";

export default function SearchInput() {
  return (
    <form action="" className="hidden lg:flex">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          type="text"
          placeholder="Search Articles..."
          className="pl-10 w-48 focus-visible:ring-1 "
        />
      </div>
    </form>
  );
}
