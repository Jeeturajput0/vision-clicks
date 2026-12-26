import { isValidObjectId } from "mongoose";
import { NextResponse } from "next/server";
import { isAdminRequestAuthorised } from "@/lib/admin-api";
import {
  deleteLeadQuery,
  getLeadQueries,
  updateLeadQueryStatus,
} from "@/lib/query-store";

export async function GET() {
  if (!(await isAdminRequestAuthorised())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    return NextResponse.json({ queries: await getLeadQueries() });
  } catch (error) {
    console.error("Failed to load enquiries:", error);
    return NextResponse.json(
      { error: "Unable to load enquiries" },
      { status: 500 },
    );
  }
}

export async function PATCH(request: Request) {
  if (!(await isAdminRequestAuthorised())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json().catch(() => null);
  if (
    !body ||
    typeof body.id !== "string" ||
    !isValidObjectId(body.id) ||
    !["new", "contacted"].includes(body.status)
  ) {
    return NextResponse.json({ error: "Invalid enquiry update" }, { status: 400 });
  }

  try {
    const query = await updateLeadQueryStatus(body.id, body.status);
    if (!query) {
      return NextResponse.json({ error: "Enquiry not found" }, { status: 404 });
    }
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Failed to update enquiry:", error);
    return NextResponse.json(
      { error: "Unable to update enquiry" },
      { status: 500 },
    );
  }
}

export async function DELETE(request: Request) {
  if (!(await isAdminRequestAuthorised())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const id = new URL(request.url).searchParams.get("id");
  if (!id || !isValidObjectId(id)) {
    return NextResponse.json({ error: "A valid enquiry ID is required" }, { status: 400 });
  }

  try {
    const deleted = await deleteLeadQuery(id);
    if (!deleted) {
      return NextResponse.json({ error: "Enquiry not found" }, { status: 404 });
    }
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Failed to delete enquiry:", error);
    return NextResponse.json(
      { error: "Unable to delete enquiry" },
      { status: 500 },
    );
  }
}
