import BlogEditor from "@/components/admin/BlogEditor";

export default async function EditBlogPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <BlogEditor slug={slug} />;
}
