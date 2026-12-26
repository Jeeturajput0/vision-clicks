import "server-only";

import { connectToDatabase } from "@/lib/mongodb";
import { BlogModel } from "@/lib/models/Blog";
import type { BlogPost } from "@/data/blog-details";

function toBlogPost(blog: BlogPost): BlogPost {
  return {
    slug: blog.slug,
    title: blog.title,
    category: blog.category,
    excerpt: blog.excerpt,
    content: blog.content,
    coverImage: blog.coverImage || "",
    author: blog.author || "Vision Clicks Team",
    publishedAt: blog.publishedAt,
    published: Boolean(blog.published),
  };
}

export async function getAllBlogPosts(): Promise<BlogPost[]> {
  await connectToDatabase();
  const docs = await BlogModel.find().sort({ publishedAt: -1, _id: -1 }).lean();
  return docs.map((doc) => toBlogPost(doc as unknown as BlogPost));
}

export async function getPublishedBlogPosts(): Promise<BlogPost[]> {
  const blogs = await getAllBlogPosts();
  return blogs.filter((blog) => blog.published);
}

export async function getBlogPost(slug: string): Promise<BlogPost | undefined> {
  await connectToDatabase();
  const doc = await BlogModel.findOne({ slug, published: true }).lean();
  return doc ? toBlogPost(doc as unknown as BlogPost) : undefined;
}

export async function saveBlogPosts(blogs: BlogPost[]) {
  await connectToDatabase();
  const nextBlogs = blogs.map(toBlogPost);

  await BlogModel.deleteMany({});
  if (nextBlogs.length > 0) {
    await BlogModel.insertMany(nextBlogs);
  }

  return nextBlogs;
}
