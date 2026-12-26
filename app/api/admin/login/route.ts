import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import {
  adminSessionCookie,
  createAdminSession,
  getAdminEmail,
  getAdminPassword,
  isValidAdminSession,
  isValidAdminCredentials,
} from "@/lib/admin-auth";

export async function GET() {
  const cookieStore = await cookies();
  const session = cookieStore.get(adminSessionCookie)?.value;
  return NextResponse.json({
    configured: Boolean(getAdminEmail() && getAdminPassword()),
    authenticated: isValidAdminSession(session),
  });
}

export async function POST(request: Request) {
  const adminEmail = getAdminEmail();
  const adminPassword = getAdminPassword();
  if (!adminEmail || !adminPassword) {
    return NextResponse.json(
      { error: "ADMIN_EMAIL and ADMIN_PASSWORD must be configured" },
      { status: 503 }
    );
  }

  const body = await request.json();
  if (
    typeof body !== "object" ||
    body === null ||
    !("email" in body) ||
    typeof body.email !== "string" ||
    !("password" in body) ||
    typeof body.password !== "string" ||
    !isValidAdminCredentials(body.email, body.password)
  ) {
    return NextResponse.json(
      { error: "Invalid email or password" },
      { status: 401 },
    );
  }

  const response = NextResponse.json({ success: true });
  response.cookies.set(
    adminSessionCookie,
    createAdminSession(adminEmail, adminPassword),
    {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 12,
    },
  );
  return response;
}

export async function DELETE() {
  const response = NextResponse.json({ success: true });
  response.cookies.delete(adminSessionCookie);
  return response;
}
