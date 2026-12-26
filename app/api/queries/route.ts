import { NextResponse } from "next/server";
import { createLeadQuery } from "@/lib/query-store";

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const contact = typeof body.contact === "string" ? body.contact.trim() : "";
  const interest =
    typeof body.interest === "string" ? body.interest.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  if (!name || !contact || name.length > 120 || contact.length > 180) {
    return NextResponse.json(
      { error: "A valid name and contact detail are required" },
      { status: 400 },
    );
  }
  if (interest.length > 160 || message.length > 5000) {
    return NextResponse.json(
      { error: "Enquiry content is too long" },
      { status: 400 },
    );
  }

  try {
    await createLeadQuery({ name, contact, interest, message });
    return NextResponse.json({ success: true }, { status: 201 });
  } catch (error) {
    console.error("Failed to save enquiry:", error);
    return NextResponse.json(
      { error: "Unable to submit your enquiry right now" },
      { status: 500 },
    );
  }
}
