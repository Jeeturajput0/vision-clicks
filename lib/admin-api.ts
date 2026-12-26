import "server-only";

import { cookies } from "next/headers";
import {
  adminSessionCookie,
  isValidAdminSession,
} from "@/lib/admin-auth";

export async function isAdminRequestAuthorised() {
  const cookieStore = await cookies();
  return isValidAdminSession(cookieStore.get(adminSessionCookie)?.value);
}
