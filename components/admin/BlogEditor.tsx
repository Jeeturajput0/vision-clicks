"use client";

import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import { ArrowLeft, Check, LoaderCircle } from "lucide-react";
import { useRouter } from "next/navigation";
import { useAdminAuth } from "@/components/admin/AdminShell";
import RichTextEditor from "@/components/admin/RichTextEditor";
import type { BlogPost } from "@/data/blog-details";

function todayIso() {
  return new Date().toISOString().slice(0, 10);
}

function slugify(value: string) {
  return value.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

const emptyBlog: BlogPost = {
  slug: "",
  title: "",
  category: "General",
  excerpt: "",
  content: "",
  coverImage: "",
  author: "Vision Clicks Team",
  publishedAt: todayIso(),
  published: true,
};

export default function BlogEditor({ slug }: { slug?: string }) {
  const router = useRouter();
  const { logout } = useAdminAuth();
  const [blogs, setBlogs] = useState<BlogPost[]>([]);
  const [blog, setBlog] = useState<BlogPost>(emptyBlog);
  const [slugEdited, setSlugEdited] = useState(Boolean(slug));
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    fetch("/api/admin/blogs")
      .then(async (response) => {
        if (response.status === 401) {
          await logout();
          throw new Error("Session expired. Please log in again.");
        }
        if (!response.ok) throw new Error("Unable to load blog data");
        return response.json();
      })
      .then((data) => {
        if (!active) return;
        const allBlogs = data.blogs as BlogPost[];
        setBlogs(allBlogs);
        if (slug) {
          const existing = allBlogs.find((item) => item.slug === slug);
          if (!existing) setError("Blog not found.");
          else setBlog({ ...existing });
        }
      })
      .catch((cause) => {
        if (active) setError(cause instanceof Error ? cause.message : "Unable to load blog data");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [logout, slug]);

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setError("");
    const nextSlug = slug || blog.slug || slugify(blog.title);
    if (blogs.some((item) => item.slug === nextSlug && item.slug !== slug)) {
      setError("A blog with this URL slug already exists.");
      setSaving(false);
      return;
    }

    const nextBlog = { ...blog, slug: nextSlug };
    const nextBlogs = slug
      ? blogs.map((item) => item.slug === slug ? nextBlog : item)
      : [...blogs, nextBlog];

    try {
      const response = await fetch("/api/admin/blogs", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ blogs: nextBlogs }),
      });
      if (response.status === 401) {
        await logout();
        return;
      }
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Unable to save blog");
      router.push("/admin/blogs");
      router.refresh();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Unable to save blog");
    } finally {
      setSaving(false);
    }
  }

  const fieldClass = "mt-2 w-full rounded-xl border border-[#D7EEF2] bg-white px-4 py-3 text-sm font-normal text-[#10243A] outline-none focus:border-[#008C95] focus:ring-2 focus:ring-[#008C95]/10";

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <Link href="/admin/blogs" className="inline-flex items-center gap-2 text-sm font-bold text-[#64748B] hover:text-[#008C95]">
        <ArrowLeft className="h-4 w-4" /> Back to blogs
      </Link>
      <header>
        <p className="font-mono text-[10px] font-bold tracking-[0.18em] text-[#008C95] uppercase">Blogs</p>
        <h2 className="mt-1 font-display text-3xl font-bold text-[#10243A]">{slug ? "Edit blog post" : "Write a blog post"}</h2>
        <p className="mt-1 text-sm text-[#64748B]">Write, format and publish your article.</p>
      </header>

      {error && <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">{error}</p>}
      {loading ? (
        <div className="grid min-h-56 place-items-center rounded-2xl border border-[#D7EEF2] bg-white"><LoaderCircle className="h-7 w-7 animate-spin text-[#008C95]" /></div>
      ) : (
        <form onSubmit={save} className="space-y-6 rounded-[24px] border border-[#D7EEF2] bg-white p-5 shadow-sm sm:p-8">
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="text-sm font-bold text-[#344054] sm:col-span-2">
              Blog title *
              <input required value={blog.title} onChange={(event) => setBlog((current) => ({
                ...current,
                title: event.target.value,
                slug: slugEdited ? current.slug : slugify(event.target.value),
              }))} className={fieldClass} />
            </label>
            <label className="text-sm font-bold text-[#344054]">
              URL slug *
              <input required value={blog.slug} disabled={Boolean(slug)} onChange={(event) => {
                setSlugEdited(true);
                setBlog((current) => ({ ...current, slug: slugify(event.target.value) }));
              }} className={`${fieldClass} disabled:bg-[#F4F9F9]`} />
            </label>
            <label className="text-sm font-bold text-[#344054]">
              Category *
              <input required value={blog.category} onChange={(event) => setBlog((current) => ({ ...current, category: event.target.value }))} list="blog-category-options" className={fieldClass} />
              <datalist id="blog-category-options">{Array.from(new Set(blogs.map((item) => item.category))).map((category) => <option key={category} value={category} />)}</datalist>
            </label>
            <label className="text-sm font-bold text-[#344054]">
              Author
              <input value={blog.author} onChange={(event) => setBlog((current) => ({ ...current, author: event.target.value }))} className={fieldClass} />
            </label>
            <label className="text-sm font-bold text-[#344054]">
              Published date
              <input type="date" value={blog.publishedAt} onChange={(event) => setBlog((current) => ({ ...current, publishedAt: event.target.value }))} className={fieldClass} />
            </label>
            <label className="text-sm font-bold text-[#344054] sm:col-span-2">
              Cover image URL
              <input type="url" value={blog.coverImage} onChange={(event) => setBlog((current) => ({ ...current, coverImage: event.target.value }))} placeholder="https://..." className={fieldClass} />
            </label>
            <label className="text-sm font-bold text-[#344054] sm:col-span-2">
              Excerpt *
              <textarea required rows={3} value={blog.excerpt} onChange={(event) => setBlog((current) => ({ ...current, excerpt: event.target.value }))} className={fieldClass} />
            </label>
          </div>

          <div>
            <label className="mb-2 block text-sm font-bold text-[#344054]">Article content *</label>
            <RichTextEditor value={blog.content} onChange={(content) => setBlog((current) => ({ ...current, content }))} placeholder="Start writing your article..." minHeight="min-h-[380px]" />
          </div>

          <label className="flex items-center gap-3 rounded-xl border border-[#D7EEF2] px-4 py-3 text-sm font-bold text-[#344054]">
            <input type="checkbox" checked={blog.published} onChange={(event) => setBlog((current) => ({ ...current, published: event.target.checked }))} className="h-4 w-4 accent-[#008C95]" />
            Publish on website
          </label>

          <div className="flex flex-col-reverse gap-3 border-t border-[#EEF8F9] pt-5 sm:flex-row sm:justify-end">
            <Link href="/admin/blogs" className="rounded-xl border border-[#D7EEF2] px-5 py-3 text-center text-sm font-bold text-[#64748B]">Cancel</Link>
            <button type="submit" disabled={saving || loading || !blog.title.trim() || !blog.category.trim() || !blog.excerpt.trim() || !blog.content.replace(/<[^>]*>/g, "").trim()} className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#008C95] px-5 py-3 text-sm font-bold text-white hover:bg-[#006B73] disabled:cursor-not-allowed disabled:opacity-50">
              <Check className="h-4 w-4" /> {saving ? "Saving..." : "Save blog"}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
