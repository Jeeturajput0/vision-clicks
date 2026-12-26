"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { Newspaper, Pencil, Plus, Search, Trash2 } from "lucide-react";
import { useAdminAuth } from "@/components/admin/AdminShell";
import type { BlogPost } from "@/data/blog-details";

export default function AdminBlogsPage() {
  const { logout } = useAdminAuth();
  const [blogs, setBlogs] = useState<BlogPost[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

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
        if (active) setBlogs(data.blogs);
      })
      .catch((cause) => {
        if (active) setError(cause instanceof Error ? cause.message : "Unable to load blogs");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [logout]);

  const publishedCount = useMemo(() => blogs.filter((blog) => blog.published).length, [blogs]);
  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    return blogs.filter(
      (blog) =>
        blog.title.toLowerCase().includes(query) ||
        blog.category.toLowerCase().includes(query) ||
        blog.slug.toLowerCase().includes(query) ||
        blog.author.toLowerCase().includes(query),
    );
  }, [blogs, search]);

  async function deleteBlog(blog: BlogPost) {
    if (!window.confirm(`Delete "${blog.title}"? This removes the public article.`)) return;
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
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Unable to delete blog");
      setBlogs(data.blogs ?? nextBlogs);
      setError("");
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Unable to delete blog");
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-[10px] font-bold tracking-[0.18em] text-[#008C95] uppercase">Manage content</p>
          <h2 className="mt-1 font-display text-3xl font-bold text-[#10243A]">Blogs</h2>
          <p className="mt-1 text-sm text-[#64748B]">Write, edit and publish articles for your website.</p>
        </div>
        <Link href="/admin/blogs/new" className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#008C95] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#006B73]">
          <Plus className="h-4 w-4" /> Add blog
        </Link>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {[
          ["Total blogs", blogs.length],
          ["Published", publishedCount],
          ["Drafts", blogs.length - publishedCount],
        ].map(([label, value]) => (
          <div key={label} className="rounded-2xl border border-[#D7EEF2] bg-white p-5">
            <p className="text-xs font-bold text-[#64748B]">{label}</p>
            <p className="mt-2 text-3xl font-black text-[#10243A]">{value}</p>
          </div>
        ))}
      </div>

      <section className="overflow-hidden rounded-[24px] border border-[#D7EEF2] bg-white">
        <div className="border-b border-[#D7EEF2] p-4 sm:p-5">
          <label className="relative block w-full sm:max-w-md">
            <Search className="absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#98A2B3]" />
            <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search blogs" className="w-full rounded-xl border border-[#D7EEF2] py-3 pr-4 pl-10 text-sm outline-none focus:border-[#008C95]" />
          </label>
        </div>
        {error && <p role="alert" className="mx-5 mt-4 rounded-xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">{error}</p>}
        {loading ? (
          <div className="grid place-items-center px-5 py-16"><div className="h-7 w-7 animate-spin rounded-full border-2 border-[#D7EEF2] border-t-[#008C95]" /></div>
        ) : filtered.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px] text-left text-sm">
              <thead className="bg-[#F7FBFC] text-[11px] font-bold tracking-wide text-[#64748B] uppercase">
                <tr>
                  <th scope="col" className="px-5 py-3">Article</th>
                  <th scope="col" className="px-5 py-3">Author</th>
                  <th scope="col" className="px-5 py-3">Published</th>
                  <th scope="col" className="px-5 py-3">Status</th>
                  <th scope="col" className="px-5 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EEF8F9]">
                {filtered.map((blog) => (
                  <tr key={blog.slug} className="hover:bg-[#F7FBFC]">
                    <th scope="row" className="max-w-sm px-5 py-4 font-bold text-[#10243A]">
                      <span className="flex items-start gap-3">
                        <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[#EEF8F9] text-[#008C95]">
                          <Newspaper className="h-4 w-4" />
                        </span>
                        <span className="min-w-0">
                          <span className="block">{blog.title}</span>
                          <span className="mt-1 block text-xs font-medium text-[#64748B]">
                            {blog.category} · /blog/{blog.slug}
                          </span>
                        </span>
                      </span>
                    </th>
                    <td className="px-5 py-4 text-[#64748B]">{blog.author}</td>
                    <td className="px-5 py-4 text-[#64748B]">{blog.publishedAt}</td>
                    <td className="px-5 py-4">
                      <span className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${blog.published ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700"}`}>
                        {blog.published ? "Published" : "Draft"}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex justify-end gap-2">
                        {blog.published && <Link href={`/blog/${blog.slug}`} target="_blank" className="rounded-xl border border-[#D7EEF2] px-3.5 py-2 text-xs font-bold text-[#64748B] hover:bg-[#F4F9F9]">View</Link>}
                        <Link href={`/admin/blogs/${blog.slug}/edit`} aria-label={`Edit ${blog.title}`} className="grid h-9 w-9 place-items-center rounded-xl border border-[#D7EEF2] text-[#64748B] hover:border-[#80D6D0] hover:text-[#008C95]"><Pencil className="h-4 w-4" /></Link>
                        <button type="button" onClick={() => deleteBlog(blog)} aria-label={`Delete ${blog.title}`} className="grid h-9 w-9 place-items-center rounded-xl border border-red-100 text-red-500 hover:bg-red-50"><Trash2 className="h-4 w-4" /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="px-5 py-14 text-center text-sm text-[#64748B]">
            {blogs.length ? "No blogs found." : "No blogs yet. Add the first post."}
          </p>
        )}
      </section>
    </div>
  );
}
