import "server-only";

import { connectToDatabase } from "@/lib/mongodb";
import { ServiceModel } from "@/lib/models/Service";
import { serviceDetails as seedServices, type ServiceDetail } from "@/data/service-details";

function toServiceDetail(service: ServiceDetail): ServiceDetail {
  return {
    slug: service.slug,
    category: service.category,
    title: service.title,
    description: service.description,
    highlights: Array.isArray(service.highlights) ? service.highlights : [],
    deliverables: Array.isArray(service.deliverables) ? service.deliverables : [],
  };
}

async function ensureSeeded() {
  const count = await ServiceModel.countDocuments();
  if (count > 0 || seedServices.length === 0) return;

  try {
    await ServiceModel.insertMany(seedServices, { ordered: false });
  } catch {
    // Another request may have seeded the collection at the same time.
  }
}

export async function getAllServiceDetails(): Promise<ServiceDetail[]> {
  try {
    await connectToDatabase();
    await ensureSeeded();
    const docs = await ServiceModel.find().sort({ _id: 1 }).lean();
    return docs.map((doc) => toServiceDetail(doc as unknown as ServiceDetail));
  } catch (error) {
    console.error("Failed to load services from MongoDB:", error);
    return seedServices;
  }
}

export async function getServiceDetail(
  slug: string
): Promise<ServiceDetail | undefined> {
  const services = await getAllServiceDetails();
  return services.find((service) => service.slug === slug);
}

export async function saveServiceDetails(services: ServiceDetail[]) {
  await connectToDatabase();
  const nextServices = services.map(toServiceDetail);

  await ServiceModel.deleteMany({});
  if (nextServices.length > 0) {
    await ServiceModel.insertMany(nextServices);
  }

  return nextServices;
}
