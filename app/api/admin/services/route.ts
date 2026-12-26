import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { getAdminEmail, getAdminPassword } from "@/lib/admin-auth";
import { isAdminRequestAuthorised } from "@/lib/admin-api";
import { getAllServiceDetails, saveServiceDetails } from "@/lib/service-store";
import { sanitizeRichText } from "@/lib/rich-text";
import type { ServiceDetail } from "@/data/service-details";

export async function GET() {
  if (!(await isAdminRequestAuthorised())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const services = (await getAllServiceDetails()).map((service) => ({
      ...service,
      description: sanitizeRichText(service.description),
    }));
    return NextResponse.json({
      services,
      configured: Boolean(getAdminEmail() && getAdminPassword()),
    });
  } catch (error) {
    console.error("Failed to load services:", error);
    return NextResponse.json(
      { error: "Unable to load services from database" },
      { status: 500 }
    );
  }
}

export async function PUT(request: Request) {
  if (!(await isAdminRequestAuthorised())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = (await request.json()) as { services?: ServiceDetail[] };
  if (!Array.isArray(body.services)) {
    return NextResponse.json(
      { error: "Services array is required" },
      { status: 400 }
    );
  }

  const slugs = new Set<string>();
  for (const service of body.services) {
    if (
      !service.slug?.trim() ||
      !service.category?.trim() ||
      !service.title?.trim() ||
      !service.description?.trim() ||
      !Array.isArray(service.highlights) ||
      !Array.isArray(service.deliverables)
    ) {
      return NextResponse.json(
        { error: "Every service requires valid content" },
        { status: 400 }
      );
    }
    if (slugs.has(service.slug)) {
      return NextResponse.json(
        { error: "Service slugs must be unique" },
        { status: 400 }
      );
    }
    slugs.add(service.slug);
  }

  try {
    const services = await saveServiceDetails(
      body.services.map((service) => ({
        ...service,
        description: sanitizeRichText(service.description),
      })),
    );
    revalidatePath("/", "layout");
    return NextResponse.json({ services });
  } catch (error) {
    console.error("Failed to save services:", error);
    return NextResponse.json(
      { error: "Unable to save services to database" },
      { status: 500 }
    );
  }
}
