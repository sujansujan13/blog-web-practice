// this code is enough for node.js but in next.js (hot reloads), it might crash
// import { PrismaClient } from "@prisma/client/extension";
// export const prisma = new PrismaClient();

//
// this code is a Singleton Pattern designed to keep your database connection stable while you are coding in Next.js.

import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { Pool } from "pg";

// This specific line of code is a TypeScript "hack" that allows you to store your database connection in a place that survives Next.js reloads.
// global: This is a special object in Node.js that stays alive as long as your server is running. Unlike a regular variable, it doesn't get "reset" when you change a line of code in your Navbar or CSS.
// as unknown as { prisma: PrismaClient }: This is a Double Type Cast.
// By default, TypeScript's global object doesn't know what prisma is. It will give you a red error saying "Property 'prisma' does not exist on type 'Global'".
// as { prisma: PrismaClient } then tells TypeScript: "Trust me, I'm putting a Prisma Client in here."
//
// IMP: It creates a "secret pocket" in the global memory of your computer that stays alive even when Next.js reloads your files.
const globalForPrisma = global as unknown as { prisma: PrismaClient }; 

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

// It says: "Check if we already have a database connection in that secret pocket. If yes, use it. Only if it's empty, create a new one."
// The log: ["query"] Part--developer's best friend--you'll be able to see exactly what Prisma is doing behind the scenes. If a query is slow or failing, you’ll see the "raw" command right there in your logs.
export const prisma =
  globalForPrisma.prisma ||
  new PrismaClient({ adapter: new PrismaPg(pool), log: ["query"] });

// This tells the app: "Only use the 'secret pocket' while I'm coding (development). When the site is live (production), just create one fresh client and stay efficient."
if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;
