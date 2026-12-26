import "server-only";

import { connectToDatabase } from "@/lib/mongodb";
import { QueryModel, type LeadQuery } from "@/lib/models/Query";

export async function createLeadQuery(query: Omit<LeadQuery, "status">) {
  await connectToDatabase();
  const created = await QueryModel.create(query);
  return created.toObject();
}

export async function getLeadQueries() {
  await connectToDatabase();
  const queries = await QueryModel.find().sort({ createdAt: -1 }).lean();
  return queries.map((query) => ({
    id: String(query._id),
    name: query.name,
    contact: query.contact,
    email: query.email ?? "",
    mobile: query.mobile ?? "",
    interest: query.interest,
    message: query.message,
    status: query.status,
    createdAt: query.createdAt,
  }));
}

export async function updateLeadQueryStatus(
  id: string,
  status: LeadQuery["status"],
) {
  await connectToDatabase();
  const updated = await QueryModel.findByIdAndUpdate(
    id,
    { status },
    { new: true, runValidators: true },
  ).lean();
  return updated;
}

export async function deleteLeadQuery(id: string) {
  await connectToDatabase();
  const result = await QueryModel.findByIdAndDelete(id);
  return Boolean(result);
}
