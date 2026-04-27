// ⚠️ A Small Warning for Next.js
// Since React-Quill needs access to the document (which only exists in the browser), it will crash your Next.js app if you try to import it normally because the server doesn't know what a "document" is.
// To fix this, you have to use Dynamic Imports so it only loads on the client-side:
// import dynamic from 'next/dynamic';
// const ReactQuill = dynamic(() => import("react-quill"), { ssr: false });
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
import { Span } from "next/dist/trace";

const ReactQuill = dynamic(() => import("react-quill-new"), {
  ssr: false,
  loading: () => <p>Loading Editor</p>,
});

const CreateArticlesPage = () => {
  const [content, setContent] = useState("");

  // When you use useActionState, React expects your Server Action function to take two arguments:
  // The previous state (what the function returned last time).
  // The submitted data (usually FormData).
  const [formState, action, isPending] = useActionState(createArticles, {
    errors: {},
  });

  const handleSubmit = async (event: React.SyntheticEvent<HTMLFormElement>) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    formData.append("content", content);

    // Wrap the action call in startTransition
    startTransition(() => {
      action(formData);
    });
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <Card>
        <CardHeader>
          <CardTitle className=" text-xl font-bold">
            Create New Article
          </CardTitle>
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
                {isPending ? "loading..." : "Publish Article"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default CreateArticlesPage;
