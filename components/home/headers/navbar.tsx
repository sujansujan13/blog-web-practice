"use client";
import Link from "next/link";
import React, { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import SearchInput from "./search-input";
import { ToggleMode } from "./toggle-mode";
import { Menu, Search, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Show, SignInButton, SignUpButton, UserButton } from "@clerk/nextjs";
import { SearchAction } from "@/actions/search";

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      //       The condition !navRef.current.contains(event.target) is the most important part.

      // If you click a link inside the menu: The guard sees the click is inside the allowed area and does nothing.

      // If you click the Hero section, the Footer, or the empty space on the sides: The guard realizes the click is outside the navbar and immediately runs setIsMobileMenuOpen(false) to shut the door.
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setIsMobileMenuOpen(false);
      }
    };
    if (isMobileMenuOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isMobileMenuOpen]);

  return (
    <nav
      ref={navRef}
      className="sticky top-0 z-50 border-b w-full  bg-background/95 backdrop:blur shadow-lg supports-backdrop-filter:bg-background/60 "
    >
      <div className="container w-full mx-auto px-4 sm:px-6 lg:px-8 ">
        {/* left section  */}
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-8">
            <Link href={"/"} className="flex items-center space-x-2">
              <span className="font-bold text-2xl">
                <span className="bg-linear-to-r from-purple-600 to-indigo-600 dark:from-purple-400 dark:to-indigo-400 bg-clip-text text-transparent">
                  Blog
                </span>
                <span className="text-foreground">Verse</span>
              </span>
            </Link>
          </div>
          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center lg:gap-10 md:gap-2">
            <Link
              href={"/articles"}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              Articles
            </Link>
            <Link
              href={"/tutorials"}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              Tutorials
            </Link>
            <Link
              href={"/about"}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              About
            </Link>
            <Link
              href={"/dashboard"}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              Dashboard
            </Link>
          </div>
          {/* right icon section  */}
          <div className="flex items-center gap-4">
            <SearchInput />
            <div className="flex items-center gap-1">
              <ToggleMode />
              <Button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                variant={"outline"}
                size={"icon"}
                className="lg:hidden flex text-muted-foreground hover:text-foreground "
              >
                {isMobileMenuOpen ? (
                  <X className="h-5 w-5 " />
                ) : (
                  <Menu className="h-5 w-5" />
                )}
              </Button>
            </div>

            <Show when="signed-in">
              <UserButton
                appearance={{
                  elements: {
                    userButtonAvatarBox: "size-40",
                  },
                }}
              />
            </Show>
            <Show when="signed-out">
              <div className="hidden lg:flex items-center gap-1">
                <SignInButton>
                  <Button>Login</Button>
                </SignInButton>
                <SignUpButton>
                  <Button>SignUp</Button>
                </SignUpButton>
              </div>
            </Show>
          </div>
        </div>

        {/* Mobile Menu  */}
        {isMobileMenuOpen && (
          <div className="absolute top-16.25 left-0 w-full bg-background border-b shadow-xl lg:hidden py-6 space-y-4 z-50 animate-in fade-in slide-in-from-top-2">
            {/* Search Bar (Mobile) */}
            <div className="px-4">
              <form action={SearchAction} className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  type="search"
                  name="search"
                  placeholder="Search articles..."
                  className="pl-10 w-full focus-visible:ring-1"
                />
              </form>
            </div>

            {/* Mobile Navigation Links */}
            <div className="space-y-2 px-4">
              <Link
                href="/articles"
                className="block px-3 py-2 text-base font-medium text-foreground"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Articles
              </Link>
              <Link
                href="/tutorials"
                className="block px-3 py-2 text-base font-medium text-foreground"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Tutorials
              </Link>
              <Link
                href="/about"
                className="block px-3 py-2 text-base font-medium text-foreground"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                About
              </Link>
              <Link
                href="/dashboard"
                className="block px-3 py-2 text-base font-medium text-foreground"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Dashboard
              </Link>
            </div>

            {/* Mobile Auth Buttons */}
            <Show when="signed-out">
              <div className="px-4 flex flex-col gap-2">
                <SignInButton>
                  <Button variant="outline" className="w-full">
                    Login
                  </Button>
                </SignInButton>
                <SignUpButton>
                  <Button className="w-full">Sign up</Button>
                </SignUpButton>
              </div>
            </Show>
          </div>
        )}
      </div>
    </nav>
  );
}
