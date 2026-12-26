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
  const mobile = typeof body.mobile === "string" ? body.mobile.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const contact = `${email} | ${mobile}`;
  const interest =
    typeof body.interest === "string" ? body.interest.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  if (
    !name ||
    name.length > 120 ||
    !email ||
    email.length > 180 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    !mobile ||
    mobile.length > 32 ||
    contact.length > 220 ||
    mobile.replace(/\D/g, "").length < 7 ||
    mobile.replace(/\D/g, "").length > 15
  ) {
    return NextResponse.json(
      { error: "A valid name, mobile number, and email are required" },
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
