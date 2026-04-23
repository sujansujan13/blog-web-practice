// import Image from "next/image";

import Navbar from "@/components/ui/home/headers/navbar";
import HeroSection from "@/components/ui/home/heroSection";
import TopArticles from "@/components/ui/home/top-articles";

export default function Home() {
  return (
    <div>
      <Navbar />
      <HeroSection />
      <section className="relative py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
              Featured Articles
            </h2>
            <p className="mt-4 text-lg text-gray-600 dark:text-gray-300">
              {" "}
              Discover our most popular and trending content
            </p>
          </div>
        </div>
        <TopArticles />
      </section>
    </div>
  );
}
