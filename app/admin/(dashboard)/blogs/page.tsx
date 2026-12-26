"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { Check, Pencil, Plus, Search, Trash2, X } from "lucide-react";
import { useAdminAuth } from "@/components/admin/AdminShell";
import type { BlogPost } from "@/data/blog-details";

function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function todayIso() {
  return new Date().toISOString().slice(0, 10);
}

function createEmptyBlog(): BlogPost {
  return {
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
}

function formatDate(value: string) {
  const date = new Date(`${value}T00:00:00`);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export default function AdminBlogsPage() {
  const { logout } = useAdminAuth();
  const [blogs, setBlogs] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<BlogPost | null>(null);
  const [originalSlug, setOriginalSlug] = useState("");
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState("");

  useEffect(() => {
    let active = true;

    fetch("/api/admin/blogs")
      .then(async (response) => {
        if (response.status === 401) {
          await logout();
          throw new Error("Session expired. Please log in again.");
        }
        if (!response.ok) throw new Error("Unable to load blogs");
        return response.json();
      })
      .then((data) => {
        if (!active) return;
        setBlogs(data.blogs);
        setLoading(false);
      })
      .catch((error) => {
        if (!active) return;
        setNotice(error instanceof Error ? error.message : "Unable to load blogs");
        setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [logout]);

  const categories = useMemo(
    () => Array.from(new Set(blogs.map((blog) => blog.category))).sort(),
    [blogs]
  );

  const publishedCount = useMemo(
    () => blogs.filter((blog) => blog.published).length,
    [blogs]
  );

  const filteredBlogs = useMemo(() => {
    const query = search.toLowerCase();
    return blogs.filter(
      (blog) =>
        blog.title.toLowerCase().includes(query) ||
        blog.category.toLowerCase().includes(query) ||
        blog.slug.includes(query) ||
        blog.author.toLowerCase().includes(query)
    );
  }, [search, blogs]);

  function openNewBlog() {
    setOriginalSlug("");
    setNotice("");
    setSelected(createEmptyBlog());
  }

  function openEdit(blog: BlogPost) {
    setOriginalSlug(blog.slug);
    setNotice("");
    setSelected({ ...blog });
  }

  async function saveBlog() {
    if (!selected) return;
    setSaving(true);
    setNotice("");

    const nextSlug = selected.slug || slugify(selected.title);
    const nextBlog: BlogPost = { ...selected, slug: nextSlug };
    let nextBlogs: BlogPost[];

    if (originalSlug) {
      nextBlogs = blogs.map((blog) =>
        blog.slug === originalSlug ? nextBlog : blog
      );
    } else {
      if (blogs.some((blog) => blog.slug === nextSlug)) {
        setNotice("A blog with this slug already exists");
        setSaving(false);
        return;
      }
      nextBlogs = [...blogs, nextBlog];
    }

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
      if (!response.ok) {
        const data = await response.json();
        setNotice(data.error || "Unable to save blog");
        setSaving(false);
        return;
      }

      const data = await response.json();
      setBlogs(data.blogs ?? nextBlogs);
      setSelected(null);
      setNotice("Blog saved successfully");
    } catch {
      setNotice("Unable to save blog");
    } finally {
      setSaving(false);
    }
  }

  async function deleteBlog(blog: BlogPost) {
    if (!window.confirm(`Delete "${blog.title}"?`)) return;
    const nextBlogs = blogs.filter((item) => item.slug !== blog.slug);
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
      if (!response.ok) {
        setNotice("Unable to delete blog");
        return;
      }
      const data = await response.json();
      setBlogs(data.blogs ?? nextBlogs);
      setNotice("Blog deleted");
    } catch {
      setNotice("Unable to delete blog");
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <p className="font-mono text-[10px] font-bold tracking-[0.18em] text-[#256CC5] uppercase">
          Dashboard
        </p>
        <h1 className="mt-1 font-display text-3xl font-bold text-[#101828]">
          Blogs
        </h1>
        <p className="mt-1 text-sm text-[#64748B]">
          Write, edit and publish articles for the website.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-[#D7EEF2] bg-white p-5">
          <p className="text-xs font-bold text-[#64748B]">Total blogs</p>
          <p className="mt-2 text-3xl font-black text-[#101828]">
            {blogs.length}
          </p>
        </div>
        <div className="rounded-2xl border border-[#D7EEF2] bg-white p-5">
          <p className="text-xs font-bold text-[#64748B]">Published</p>
          <p className="mt-2 text-3xl font-black text-[#256CC5]">
            {publishedCount}
          </p>
        </div>
        <div className="rounded-2xl border border-[#D7EEF2] bg-white p-5">
          <p className="text-xs font-bold text-[#64748B]">Drafts</p>
          <p className="mt-2 text-3xl font-black text-[#101828]">
            {blogs.length - publishedCount}
          </p>
        </div>
      </div>

      <div className="overflow-hidden rounded-[24px] border border-[#D7EEF2] bg-white">
        <div className="flex flex-col gap-3 border-b border-[#D7EEF2] p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
          <div className="relative w-full sm:max-w-md">
            <Search className="absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#98A2B3]" />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search blogs"
              className="w-full rounded-xl border border-[#D7EEF2] py-3 pr-4 pl-10 text-sm outline-none focus:border-[#256CC5]"
            />
          </div>
          <button
            type="button"
            onClick={openNewBlog}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#256CC5] px-5 py-3 text-sm font-bold text-white hover:bg-[#101828]"
          >
            <Plus className="h-4 w-4" />
            Add blog
          </button>
        </div>

        {notice && (
          <div className="mx-4 mt-4 flex items-center gap-2 rounded-xl border border-[#BCDFE4] bg-[#EEF8F9] px-4 py-3 text-sm font-bold text-[#256CC5] sm:mx-5">
            <Check className="h-4 w-4" />
            {notice}
          </div>
        )}

        {loading ? (
          <div className="grid place-items-center px-5 py-16">
            <div className="h-7 w-7 animate-spin rounded-full border-2 border-[#D7EEF2] border-t-[#256CC5]" />
          </div>
        ) : (
          <div className="divide-y divide-[#EEF8F9]">
            {filteredBlogs.map((blog) => (
              <div
                key={blog.slug}
                className="flex flex-col gap-4 px-4 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-5"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="font-bold text-[#101828]">{blog.title}</h2>
                    <span className="rounded-full bg-[#EEF8F9] px-2.5 py-1 text-[10px] font-bold text-[#256CC5]">
                      {blog.category}
                    </span>
                    <span
                      className={
                        blog.published
                          ? "rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-bold text-emerald-700"
                          : "rounded-full bg-amber-50 px-2.5 py-1 text-[10px] font-bold text-amber-700"
                      }
                    >
                      {blog.published ? "Published" : "Draft"}
                    </span>
                  </div>
                  <p className="mt-1 max-w-2xl truncate text-xs text-[#64748B]">
                    /blog/{blog.slug} · {formatDate(blog.publishedAt)} ·{" "}
                    {blog.author}
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  {blog.published && (
                    <Link
                      href={`/blog/${blog.slug}`}
                      target="_blank"
                      className="rounded-xl border border-[#D7EEF2] px-3.5 py-2 text-xs font-bold text-[#475467] hover:bg-[#F4F9F9]"
                    >
                      Preview
                    </Link>
                  )}
                  <button
                    type="button"
                    onClick={() => openEdit(blog)}
                    className="grid h-9 w-9 place-items-center rounded-xl border border-[#D7EEF2] text-[#475467] hover:border-[#89C5CE] hover:text-[#256CC5]"
                    aria-label={`Edit ${blog.title}`}
                  >
                    <Pencil className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteBlog(blog)}
                    className="grid h-9 w-9 place-items-center rounded-xl border border-red-100 text-red-500 hover:bg-red-50"
                    aria-label={`Delete ${blog.title}`}
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
            {filteredBlogs.length === 0 && (
              <div className="px-5 py-14 text-center text-sm text-[#64748B]">
                {blogs.length === 0
                  ? "No blogs yet. Click “Add blog” to write your first article."
                  : "No blogs found."}
              </div>
            )}
          </div>
        )}
      </div>

      {selected && (
        <div className="fixed inset-0 z-[100] grid place-items-center bg-[#101828]/50 p-4 backdrop-blur-sm">
          <div className="max-h-[calc(100vh-2rem)] w-full max-w-2xl overflow-y-auto rounded-[24px] bg-white shadow-2xl">
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#D7EEF2] bg-white px-5 py-4 sm:px-6">
              <div>
                <p className="text-xs font-bold text-[#256CC5]">
                  {originalSlug ? "Edit blog" : "New blog"}
                </p>
                <h2 className="mt-1 text-lg font-black text-[#101828]">
                  {originalSlug ? selected.title : "Write a new article"}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="grid h-9 w-9 place-items-center rounded-xl border border-[#D7EEF2] text-[#64748B]"
                aria-label="Close editor"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="grid gap-5 px-5 py-6 sm:grid-cols-2 sm:px-6">
              <label className="text-sm font-bold text-[#344054]">
                Blog title
                <input
                  value={selected.title}
                  onChange={(event) =>
                    setSelected({
                      ...selected,
                      title: event.target.value,
                      slug: originalSlug
                        ? selected.slug
                        : slugify(event.target.value),
                    })
                  }
                  className="mt-2 w-full rounded-xl border border-[#D7EEF2] px-4 py-3 text-sm font-normal outline-none focus:border-[#256CC5]"
                />
              </label>
              <label className="text-sm font-bold text-[#344054]">
                URL slug
                <input
                  value={selected.slug}
                  onChange={(event) =>
                    setSelected({
                      ...selected,
                      slug: slugify(event.target.value),
                    })
                  }
                  disabled={Boolean(originalSlug)}
                  className="mt-2 w-full rounded-xl border border-[#D7EEF2] px-4 py-3 text-sm font-normal outline-none focus:border-[#256CC5] disabled:bg-[#F4F9F9]"
                />
              </label>
              <label className="text-sm font-bold text-[#344054]">
                Category
                <input
                  value={selected.category}
                  onChange={(event) =>
                    setSelected({ ...selected, category: event.target.value })
                  }
                  list="blog-categories"
                  className="mt-2 w-full rounded-xl border border-[#D7EEF2] px-4 py-3 text-sm font-normal outline-none focus:border-[#256CC5]"
                />
                <datalist id="blog-categories">
                  {categories.map((category) => (
                    <option key={category} value={category} />
                  ))}
                </datalist>
              </label>
              <label className="text-sm font-bold text-[#344054]">
                Author
                <input
                  value={selected.author}
                  onChange={(event) =>
                    setSelected({ ...selected, author: event.target.value })
                  }
                  className="mt-2 w-full rounded-xl border border-[#D7EEF2] px-4 py-3 text-sm font-normal outline-none focus:border-[#256CC5]"
                />
              </label>
              <label className="text-sm font-bold text-[#344054]">
                Published date
                <input
                  type="date"
                  value={selected.publishedAt}
                  onChange={(event) =>
                    setSelected({
                      ...selected,
                      publishedAt: event.target.value,
                    })
                  }
                  className="mt-2 w-full rounded-xl border border-[#D7EEF2] px-4 py-3 text-sm font-normal outline-none focus:border-[#256CC5]"
                />
              </label>
              <label className="flex items-center gap-3 self-end rounded-xl border border-[#D7EEF2] px-4 py-3 text-sm font-bold text-[#344054]">
                <input
                  type="checkbox"
                  checked={selected.published}
                  onChange={(event) =>
                    setSelected({
                      ...selected,
                      published: event.target.checked,
                    })
                  }
                  className="h-4 w-4 accent-[#256CC5]"
                />
                Published on website
              </label>
              <label className="text-sm font-bold text-[#344054] sm:col-span-2">
                Cover image URL
                <input
                  value={selected.coverImage}
                  onChange={(event) =>
                    setSelected({ ...selected, coverImage: event.target.value })
                  }
                  placeholder="https://images.unsplash.com/..."
                  className="mt-2 w-full rounded-xl border border-[#D7EEF2] px-4 py-3 text-sm font-normal outline-none focus:border-[#256CC5]"
                />
              </label>
              <label className="text-sm font-bold text-[#344054] sm:col-span-2">
                Excerpt
                <textarea
                  value={selected.excerpt}
                  onChange={(event) =>
                    setSelected({ ...selected, excerpt: event.target.value })
                  }
                  rows={3}
                  className="mt-2 w-full resize-y rounded-xl border border-[#D7EEF2] px-4 py-3 text-sm leading-relaxed font-normal outline-none focus:border-[#256CC5]"
                />
              </label>
              <label className="text-sm font-bold text-[#344054] sm:col-span-2">
                Content
                <span className="mt-1 mb-2 block text-xs font-normal text-[#98A2B3]">
                  Separate paragraphs with a blank line.
                </span>
                <textarea
                  value={selected.content}
                  onChange={(event) =>
                    setSelected({ ...selected, content: event.target.value })
                  }
                  rows={10}
                  className="w-full resize-y rounded-xl border border-[#D7EEF2] px-4 py-3 text-sm leading-relaxed font-normal outline-none focus:border-[#256CC5]"
                />
              </label>
            </div>

            <div className="sticky bottom-0 flex items-center justify-end gap-3 border-t border-[#D7EEF2] bg-white px-5 py-4 sm:px-6">
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="rounded-xl border border-[#D7EEF2] px-5 py-3 text-sm font-bold text-[#475467]"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={saveBlog}
                disabled={
                  saving ||
                  !selected.title.trim() ||
                  !selected.category.trim() ||
                  !selected.excerpt.trim() ||
                  !selected.content.trim()
                }
                className="inline-flex items-center gap-2 rounded-xl bg-[#256CC5] px-5 py-3 text-sm font-bold text-white disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Check className="h-4 w-4" />
                {saving ? "Saving..." : "Save blog"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
