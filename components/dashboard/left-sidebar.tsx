"use client";
import React, { useState } from "react";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "../ui/sheet";
import { Button } from "../ui/button";
import {
  BarChart,
  FileText,
  LayoutDashboard,
  MessageCircle,
  Settings,
} from "lucide-react";
import Link from "next/link";

const LeftSidebar = () => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div >
      {/* Mobile SideBar */}
      {/* open={isOpen}: Tells the component whether it should currently be visible based on your React state.
      onOpenChange={setIsOpen}: This is a helper function. If a user clicks outside the menu or hits the "ESC" key, it automatically updates your isOpen state to false to close it. */}
      <Sheet open={isOpen} onOpenChange={setIsOpen}>
        {/* <SheetTrigger>: This is the "Button." Whatever you put inside these tags (like a Menu Icon) will open the sidebar when clicked.
        In React and libraries like Radix UI or shadcn/ui, "asChild" is a special prop used to prevent "component nesting headaches."
        Practically, it tells the SheetTrigger component: "Don't create your own button. Just take the properties I gave you and apply them to my actual child element (the <Button />)." */}
        <SheetTrigger asChild>
          <Button variant="outline" className="md:hidden p-4 mt-4.5">
            <LayoutDashboard className="w-5 h-5" />
          </Button>
        </SheetTrigger>
        {/* <SheetContent>: This is the "Container." This is where you put your navigation links, user profile info, or settings. Everything inside here stays hidden until the trigger is clicked. */}
        <SheetContent side={"left"} className="w-50">
          <SheetHeader>
            <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
            <SheetDescription className="sr-only">
              Access your dashboard and settings.
            </SheetDescription>
          </SheetHeader>
          <DashboardSideBar setOpen={setIsOpen} />
        </SheetContent>
      </Sheet>

      {/* Desktop Dashboard */}
      <div className="w-62.5 px-5 py-8 h-screen hidden md:block  border-r bg-background  ">
        <DashboardSideBar />
      </div>
    </div>
  );
};

export default LeftSidebar;

const DashboardSideBar = ({
  setOpen,
}: {
  setOpen?: (open: boolean) => void;
}) => {
  // A helper function to handle the click
  const handleLinkClick = () => {
    if (setOpen) {
      setOpen(false); // This closes the sheet!
    }
  };
  return (
    <div className="h-full px-4  space-y-4">
      <div className="flex items-center justify-start gap-2 px-2">
        <Link href={"/"}>
          <span className="text-xl font-bold">BlogVerse</span>
        </Link>
      </div>

      <nav>
        <Link href={"/dashboard"} onClick={handleLinkClick}>
          <Button variant="ghost" className="w-full justify-start">
            <LayoutDashboard className="w-5 h-5 mr-2" />
            Overview
          </Button>
        </Link>
        <Link href={"/dashboard"} onClick={handleLinkClick}>
          <Button variant="ghost" className="w-full justify-start">
            <FileText className="w-5 h-5 mr-2" />
            Articles
          </Button>
        </Link>
        <Link href={"/dashboard"} onClick={handleLinkClick}>
          <Button variant="ghost" className="w-full justify-start">
            <MessageCircle className="w-5 h-5 mr-2" />
            Comments
          </Button>
        </Link>
        <Link href={"/dashboard"} onClick={handleLinkClick}>
          <Button variant="ghost" className="w-full justify-start">
            <BarChart className="w-5 h-5 mr-2" />
            Analytics
          </Button>
        </Link>
        <Link href={"/dashboard"} onClick={handleLinkClick}>
          <Button variant="ghost" className="w-full justify-start">
            <Settings className="w-5 h-5 mr-2" />
            Settings
          </Button>
        </Link>
      </nav>
    </div>
  );
};
