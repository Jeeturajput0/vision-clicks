import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Newspaper } from "lucide-react";
import { connection } from "next/server";
import PageHero from "@/components/PageHero";
import CTA from "@/components/CTA";
import { getPublishedBlogPosts } from "@/lib/blog-store";

export const instant = false;

export const metadata: Metadata = {
  title: "Blog | Vision Clicks",
  description:
    "Insights, updates and practical guides on software, design and digital growth from the Vision Clicks team.",
};

function formatDate(value: string) {
  const date = new Date(`${value}T00:00:00`);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default async function BlogPage() {
  await connection();
  const blogs = await getPublishedBlogPosts();

  return (
    <>
      <PageHero
        eyebrow="Blog"
        title="Insights &"
        highlight="updates"
        description="Practical guides, product thinking and stories from the Vision Clicks team."
        crumb="Blog"
        compact
        trail={false}
        illustration="insights"
      />

      <section className="bg-white py-10 sm:py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {blogs.length === 0 ? (
            <div className="rounded-[28px] border border-dashed border-[#BCDFE4] bg-[#F4F9F9] px-6 py-16 text-center">
              <span className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-white text-[#008C95] shadow-sm">
                <Newspaper className="h-5 w-5" />
              </span>
              <h2 className="mt-5 font-display text-2xl font-bold text-[#10243A]">
                No articles published yet
              </h2>
              <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[#64748B]">
                Fresh insights are on the way. Check back soon for new posts
                from our team.
              </p>
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {blogs.map((blog) => (
                <Link
                  key={blog.slug}
                  href={`/blog/${blog.slug}`}
                  className="group flex flex-col overflow-hidden rounded-[24px] border border-[#D7EEF2] bg-white transition hover:-translate-y-1 hover:border-[#80D6D0] hover:shadow-soft"
                >
                  {blog.coverImage ? (
                    <img
                      src={blog.coverImage}
                      alt={blog.title}
                      className="h-52 w-full object-cover"
                    />
                  ) : (
                    <div className="grid h-52 w-full place-items-center bg-gradient-to-br from-[#D7EEF2] to-[#F4F9F9] text-[#008C95]">
                      <Newspaper className="h-8 w-8" />
                    </div>
                  )}
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold text-[#64748B]">
                      <span className="rounded-full bg-[#EEF8F9] px-2.5 py-1 text-[#008C95]">
                        {blog.category}
                      </span>
                      <span>{formatDate(blog.publishedAt)}</span>
                    </div>
                    <h2 className="mt-4 font-display text-xl font-bold tracking-tight text-[#10243A] group-hover:text-[#008C95]">
                      {blog.title}
                    </h2>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-[#64748B]">
                      {blog.excerpt}
                    </p>
                    <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#008C95]">
                      Read article
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      <CTA />
    </>
  );
}
