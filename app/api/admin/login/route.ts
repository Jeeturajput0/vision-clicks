import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import {
  adminSessionCookie,
  createAdminSession,
  getAdminPassword,
  isValidAdminSession,
  isValidPassword,
} from "@/lib/admin-auth";

export async function GET() {
  const cookieStore = await cookies();
  const session = cookieStore.get(adminSessionCookie)?.value;
  return NextResponse.json({
    configured: Boolean(getAdminPassword()),
    authenticated: isValidAdminSession(session),
  });
}

export async function POST(request: Request) {
  if (!getAdminPassword()) {
    return NextResponse.json(
      { error: "ADMIN_PASSWORD is not configured" },
      { status: 503 }
    );
  }

  const body = await request.json();
  if (!isValidPassword(String(body.password ?? ""))) {
    return NextResponse.json({ error: "Invalid password" }, { status: 401 });
  }

  const response = NextResponse.json({ success: true });
  response.cookies.set(adminSessionCookie, createAdminSession(getAdminPassword()), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 12,
  });
  return response;
}

export async function DELETE() {
  const response = NextResponse.json({ success: true });
  response.cookies.delete(adminSessionCookie);
  return response;
}
