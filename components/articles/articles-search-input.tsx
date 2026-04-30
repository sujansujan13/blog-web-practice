import { Search } from "lucide-react";
import React from "react";
import { Input } from "../ui/input";

export default function ArticlesSearchInput() {
  return (
    <form className="w-full max-w-md mx-auto px-4 md:px-0">
      <div className="relative ">
        {/* imp:top:1/2 */}
        {/* Absolute, vertically centered container for the icon */}
        <div className="absolute left-3 md:top-2.5  inset-y-0 flex items-center pointer-events-none">
          <Search className="w-5 h-5 text-muted-foreground" />
        </div>
        <Input
          type="text"
          name="search"
          placeholder="Search Articles..."
          className="w-full pl-10 pr-4 md:py-6 text-sm md:text-lg"
        />
      </div>
    </form>
  );
}
