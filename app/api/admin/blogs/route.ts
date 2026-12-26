import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { isAdminRequestAuthorised } from "@/lib/admin-api";
import { getAllBlogPosts, saveBlogPosts } from "@/lib/blog-store";
import type { BlogPost } from "@/data/blog-details";
import { sanitizeRichText } from "@/lib/rich-text";

function todayIso() {
  return new Date().toISOString().slice(0, 10);
}

function normaliseBlog(blog: BlogPost): BlogPost {
  return {
    slug: blog.slug.trim(),
    title: blog.title.trim(),
    category: blog.category.trim(),
    excerpt: blog.excerpt.trim(),
    content: sanitizeRichText(blog.content.trim()),
    coverImage: (blog.coverImage || "").trim(),
    author: (blog.author || "").trim() || "Vision Clicks Team",
    publishedAt: (blog.publishedAt || "").trim() || todayIso(),
    published: Boolean(blog.published),
  };
}

export async function GET() {
  if (!(await isAdminRequestAuthorised())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const blogs = (await getAllBlogPosts()).map((blog) => ({
      ...blog,
      content: sanitizeRichText(blog.content),
    }));
    return NextResponse.json({ blogs });
  } catch (error) {
    console.error("Failed to load blogs:", error);
    return NextResponse.json(
      { error: "Unable to load blogs from database" },
      { status: 500 }
    );
  }
}

export async function PUT(request: Request) {
  if (!(await isAdminRequestAuthorised())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = (await request.json()) as { blogs?: BlogPost[] };
  if (!Array.isArray(body.blogs)) {
    return NextResponse.json(
      { error: "Blogs array is required" },
      { status: 400 }
    );
  }

  const slugs = new Set<string>();
  for (const blog of body.blogs) {
    if (
      !blog.slug?.trim() ||
      !blog.title?.trim() ||
      !blog.category?.trim() ||
      !blog.excerpt?.trim() ||
      !blog.content?.trim()
    ) {
      return NextResponse.json(
        { error: "Every blog requires a title, slug, category, excerpt and content" },
        { status: 400 }
      );
    }
    if (slugs.has(blog.slug.trim())) {
      return NextResponse.json(
        { error: "Blog slugs must be unique" },
        { status: 400 }
      );
    }
    slugs.add(blog.slug.trim());
  }

  try {
    const blogs = await saveBlogPosts(body.blogs.map(normaliseBlog));
    revalidatePath("/", "layout");
    return NextResponse.json({ blogs });
  } catch (error) {
    console.error("Failed to save blogs:", error);
    return NextResponse.json(
      { error: "Unable to save blogs to database" },
      { status: 500 }
    );
  }
}
