import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { BlogPost } from "@/data/blog-details";

export default function LatestBlogs({ blogs }: { blogs: BlogPost[] }) {
  if (blogs.length === 0) return null;

  return (
    <section className="bg-[#F4F9F9] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs font-bold tracking-[0.18em] text-[#006B73] uppercase">
              From the blog
            </p>
            <h2 className="mt-3 max-w-2xl font-display text-3xl font-black tracking-tight text-[#10243A] sm:text-4xl">
              Ideas to help your business grow
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-6 text-[#64748B] sm:text-base">
              Practical guides on building better websites and mobile apps.
            </p>
          </div>
          <Link
            href="/blog"
            className="inline-flex w-fit items-center gap-2 text-sm font-bold text-[#008C95] transition hover:text-[#006B73]"
          >
            View all articles <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {blogs.map((blog) => (
            <article
              key={blog.slug}
              className="group overflow-hidden rounded-3xl border border-[#D7EEF2] bg-white shadow-[0_14px_36px_-24px_rgb(0_0_0/0.45)] transition hover:-translate-y-1 hover:shadow-[0_24px_48px_-24px_rgb(0_0_0/0.35)]"
            >
              <Link
                href={`/blog/${blog.slug}`}
                aria-label={`Read ${blog.title}`}
                className="relative block aspect-[16/8] overflow-hidden bg-[#D7EEF2]"
              >
                {blog.coverImage && (
                  <Image
                    src={blog.coverImage}
                    alt={blog.title}
                    width={960}
                    height={480}
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                  />
                )}
              </Link>
              <div className="p-6 sm:p-8">
                <span className="inline-flex rounded-full bg-[#EEF8F9] px-3 py-1 text-xs font-bold text-[#006B73]">
                  {blog.category}
                </span>
                <h3 className="mt-4 font-display text-xl font-bold leading-snug text-[#10243A] transition group-hover:text-[#008C95] sm:text-2xl">
                  <Link href={`/blog/${blog.slug}`}>{blog.title}</Link>
                </h3>
                <p className="mt-3 text-sm leading-6 text-[#64748B]">
                  {blog.excerpt}
                </p>
                <Link
                  href={`/blog/${blog.slug}`}
                  className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#008C95]"
                >
                  Read article
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
