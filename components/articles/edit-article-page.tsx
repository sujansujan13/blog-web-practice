// in this page, the first thing we do is to populate the exact article data
// for this we 1st get the unique article using params and pass it using props and then set the defaultvalue of inputs to them
"use client";
import React, {
  FormEvent,
  startTransition,
  useActionState,
  useState,
} from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import dynamic from "next/dynamic";
// IMPORTANT: This line is what fixes those big arrows!
import "react-quill-new/dist/quill.snow.css";
import { Button } from "../ui/button";
import { createArticles } from "@/actions/create-article";
import type { Articles } from "@prisma/client";
import Image from "next/image";
import { editArticles } from "@/actions/edit-article";

type articleprops = {
  article: {
    id: string;
    title: string;
    content: string;
    category: string;
    featuredImages: string | null;
    authorId: string;
    createdAt: Date;
  };
};
const ReactQuill = dynamic(() => import("react-quill-new"), {
  ssr: false,
  loading: () => <p>Loading Editor</p>,
});

const EditArticlePage = ({ article }: articleprops) => {
  const [content, setContent] = useState(article.content);

  const [formState, action, isPending] = useActionState(
    editArticles.bind(null, article.id),
    {
      errors: {},
    },
  );

  const handleSubmit = async (event: React.SyntheticEvent<HTMLFormElement>) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    formData.append("content", content);

    startTransition(() => {
      action(formData);
    });
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <Card>
        <CardHeader>
          <CardTitle className=" text-xl font-bold">Edit Article</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="title">Article Title:</Label>
              {formState.errors?.formErrors && (
                <div className="p-3 mb-4 text-sm text-red-800 rounded-lg bg-red-50 border border-red-200">
                  <p className="font-bold">Submission Error:</p>
                  <ul>
                    {formState.errors.formErrors.map((error, index) => (
                      <li key={index}>{error}</li>
                    ))}
                  </ul>
                </div>
              )}
              <Input
                id="title"
                type="text"
                name="title"
                defaultValue={article.title}
                placeholder="Enter an Article Title"
                className="placeholder:text-xs md:placeholder:text-sm"
              />
              {formState.errors.title && (
                <span className="text-red-600 text-sm">
                  {formState.errors.title[0]}
                </span>
              )}
            </div>
            <div className="space-y-2">
              <Label>Category</Label>
              <select
                id="category"
                name="category"
                defaultValue={article.category}
                className="w-full py-1.5 border rounded-lg outline-none focus:shadow text-muted-foreground p-1.5 text-xs "
              >
                <option value="">Select Category</option>
                <option value="technology">Technology</option>
                <option value="programming">Programming</option>
                <option value="web-development">Web Development</option>
              </select>
              {formState.errors.category && (
                <span className="text-red-600 text-sm">
                  {formState.errors.category[0]}
                </span>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="featuredImage">Featured Image</Label>
              {article.featuredImages && (
                <div className="relative w-full h-70 ">
                  <Image
                    src={article.featuredImages}
                    alt="featuredImage"
                    fill
                    className="object-cover rounded-lg"
                  />
                  <p className=" text-sm absolute bottom-2 left-2 z-10 text-white bg-black py-1 px-2 rounded ">
                    Current Featured Image
                  </p>
                </div>
              )}
              <Input
                id="featuredImage"
                name="featuredImage"
                type="file"
                accept="image/*"
                className="text-sm text-muted-foreground"
              />

              {formState.errors.featuredImage && (
                <span className="text-red-600 text-sm">
                  {formState.errors.featuredImage[0]}
                </span>
              )}
            </div>
            <div className="space-y-2">
              <Label>Content</Label>
              <ReactQuill
                theme="snow"
                value={content}
                // In React, once you use the value prop, the defaultValue prop is ignored. The value prop tells React: "Ignore the DOM; this component should always show exactly what is in the content state."
                // defaultValue={article.content}
                onChange={setContent}
                placeholder="Start Writing Something Amazing"
              />
              {formState.errors.content && (
                <span className="text-red-600 text-sm">
                  {formState.errors.content[0]}
                </span>
              )}
            </div>
            {/* publish and cancel button */}
            <div className="flex  justify-end gap-x-1">
              <Button
                variant={"destructive"}
                className="text-xs md:text-sm font-bold"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                className="text-xs md:text-sm"
                disabled={isPending}
              >
                {isPending ? "loading..." : "Edit Article"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default EditArticlePage;

// Standard inputs like type="text" or <select> are built-in browser elements. The browser knows how to track what the user types into them without any help from React.
// ReactQuill is different. It isn't a standard HTML element; it’s a complex JavaScript library.
// It needs to track bolding, italics, links, and HTML tags (like <h1> or <b>).
// Because it needs to "re-render" the styling as you type, it requires a State to keep the "Source of Truth" in sync between the library and React.
