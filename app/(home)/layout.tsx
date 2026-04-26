//The currentUser() function is a server-side helper provided by Clerk that allows you to access the full user profile (email, name, profile picture, etc.) directly inside a React Server Component.
//
// retrieve the user credentials from clerk using function currentUser()
// check the availability of user in clerk
// check if there is the user alredy registered in the neon db using prisma, for that setup prismaClient
// if not create one
import { prisma } from "@/prisma/prisma";

import { currentUser } from "@clerk/nextjs/server";

const layout = async ({ children }: { children: React.ReactNode }) => {
  const user = await currentUser();

  // This is the biggest blunder for a coder. the problem it arises is when there is no user even for a short period of time, the UI paints blank and remains the same which is a serious issue
  // if (!user) return null;

  if (!user) {
    // Instead of return null, we redirect or just show children
    // return redirect('/sign-in');
    return <>{children}</>;
  }

  const loggedInUser = await prisma.user.findUnique({
    where: { clerkUserId: user?.id },
  });

  if (!loggedInUser) {
    await prisma.user.create({
      data: {
        name: user?.fullName as string,
        clerkUserId: user.id,
        email: user.emailAddresses[0].emailAddress, //Since Clerk allows a user to have multiple email addresses (like a primary one, a work one, and a backup one), they store them in an Array.
        imageUrl: user.imageUrl,
      },
    });
  }

  return <div>{children}</div>;
};

export default layout;
