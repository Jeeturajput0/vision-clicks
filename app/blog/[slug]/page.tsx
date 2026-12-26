import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CalendarDays, UserRound } from "lucide-react";
import { connection } from "next/server";
import PageHero from "@/components/PageHero";
import CTA from "@/components/CTA";
import { getBlogPost } from "@/lib/blog-store";

export const instant = false;

type Props = {
  params: Promise<{ slug: string }>;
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

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const blog = await getBlogPost(slug);

  if (!blog) {
    return { title: "Blog | Vision Clicks" };
  }

  return {
    title: `${blog.title} | Vision Clicks`,
    description: blog.excerpt,
  };
}

export default async function BlogDetailPage({ params }: Props) {
  await connection();
  const { slug } = await params;
  const blog = await getBlogPost(slug);

  if (!blog) notFound();

  const paragraphs = blog.content
    .split(/\n\s*\n/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);

  return (
    <>
      <PageHero
        eyebrow={blog.category}
        title={blog.title}
        highlight=""
        description={blog.excerpt}
        crumb="Blog"
      />

      <section className="bg-white py-10 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm font-bold text-[#256CC5] transition hover:text-[#101828]"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to all blogs
          </Link>

          <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-bold text-[#64748B]">
            <span className="rounded-full bg-[#EEF8F9] px-3 py-1 text-[#256CC5]">
              {blog.category}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CalendarDays className="h-4 w-4" />
              {formatDate(blog.publishedAt)}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <UserRound className="h-4 w-4" />
              {blog.author}
            </span>
          </div>

          {blog.coverImage && (
            <img
              src={blog.coverImage}
              alt={blog.title}
              className="mt-8 max-h-[480px] w-full rounded-[28px] border border-[#D7EEF2] object-cover"
            />
          )}

          <article className="mt-8 space-y-5 text-base leading-8 text-[#475467]">
            {paragraphs.map((paragraph, index) => (
              <p key={index} className="whitespace-pre-line">
                {paragraph}
              </p>
            ))}
          </article>
        </div>
      </section>

      <CTA />
    </>
  );
}
