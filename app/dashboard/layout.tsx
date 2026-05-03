import LeftSidebar from "@/components/dashboard/left-sidebar";
import React from "react";

const layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="min-h-screen overflow-x-hidden w-full">
      <div className="flex">
        {/* to make leftsidebar fixed for a dashboard page, layout page is generated */}
        <LeftSidebar />
        {/* flex-1 takes the remaining full-space  */}
        <div className="flex-1 min-w-0"> {children}</div>
      </div>
    </div>
  );
};

export default layout;
