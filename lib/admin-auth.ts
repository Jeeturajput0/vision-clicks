import "server-only";

import { createHash, timingSafeEqual } from "node:crypto";

export const adminSessionCookie = "vision_clicks_admin";

export function getAdminPassword() {
  return process.env.ADMIN_PASSWORD?.trim() || "";
}

export function isValidPassword(password: string) {
  const configured = getAdminPassword();
  if (!configured) return false;

  const actual = createHash("sha256").update(password).digest();
  const expected = createHash("sha256").update(configured).digest();
  return timingSafeEqual(actual, expected);
}

export function createAdminSession(password: string) {
  return createHash("sha256")
    .update(`${password}:vision-clicks-admin-session`)
    .digest("hex");
}

export function isValidAdminSession(session?: string) {
  const configured = getAdminPassword();
  if (!configured || !session) return false;
  return timingSafeEqual(
    createHash("sha256").update(session).digest(),
    createHash("sha256").update(createAdminSession(configured)).digest()
  );
}
