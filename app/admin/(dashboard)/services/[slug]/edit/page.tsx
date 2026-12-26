import ServiceEditor from "@/components/admin/ServiceEditor";

export default async function EditServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <ServiceEditor slug={slug} />;
}
