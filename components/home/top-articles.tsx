import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import Link from "next/link";
import Image from "next/image";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export default function TopArticles() {
  return (
    <div className="grid gap-8 sm:grid-col-2 md:grid-cols-3 px-4">
      <Card
        className={cn(
          "group relative overflow-hidden transition-all hover:scale-[1.02] ",
          "border border-gray-200/50 dark:border-white/10 ",
          "bg-white dark:bg-gray-900/10 backdrop:blur-lg",
        )}
      >
        <div className="p-6">
          {/* IMP: Dynamic */}
          <Link href={`/articles/${1234}`}>
            {/* image container */}
            <div className="relative mb-4 h-48 overflow-hidden w-full rounded-xl ">
              <Image
                src="https://plus.unsplash.com/premium_photo-1683309565422-77818a287060?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8YmxvZ3xlbnwwfHwwfHx8MA%3D%3D"
                alt="article-image"
                fill
                className="object-cover"
              />
            </div>
            {/* author-info */}
            <div className="flex items-center  gap-3 text-sm text-gray-500 dark:text-gray-400">
              <Avatar className="h-8 w-8">
                <AvatarImage src={""} />
                {/* alternate name for avatar */}
                <AvatarFallback>CN</AvatarFallback>
              </Avatar>
              <span>Ishwor Pandey</span>
            </div>
            {/* article title and category */}
            <h3 className="mt-4 text-xl font-semibold text-gray-900 dark:text-white">
              How to become frontend developer in 2026
            </h3>
            <p className="mt-2 text-gray-600 dark:text-gray-300">
              Web Development
            </p>
            {/* article meta info  */}
            <div className="mt-3 flex items-center justify-between text-sm text-gray-500 dark:text-gray-400">
              <span>date added</span>
              <span>read time</span>
            </div>
          </Link>
        </div>
      </Card>
    </div>
  );
}
