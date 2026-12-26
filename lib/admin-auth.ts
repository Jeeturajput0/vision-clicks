import "server-only";

import { createHash, timingSafeEqual } from "node:crypto";

export const adminSessionCookie = "vision_clicks_admin";

export function getAdminEmail() {
  return process.env.ADMIN_EMAIL?.trim().toLowerCase() || "";
}

export function getAdminPassword() {
  return process.env.ADMIN_PASSWORD?.trim() || "";
}

export function isValidAdminCredentials(email: string, password: string) {
  const configuredEmail = getAdminEmail();
  const configured = getAdminPassword();
  if (!configuredEmail || !configured) return false;

  const actualEmail = createHash("sha256")
    .update(email.trim().toLowerCase())
    .digest();
  const expectedEmail = createHash("sha256").update(configuredEmail).digest();
  const actualPassword = createHash("sha256").update(password).digest();
  const expected = createHash("sha256").update(configured).digest();
  return timingSafeEqual(actualEmail, expectedEmail) &&
    timingSafeEqual(actualPassword, expected);
}

export function createAdminSession(email: string, password: string) {
  return createHash("sha256")
    .update(
      `${email.trim().toLowerCase()}:${password}:vision-clicks-admin-session`,
    )
    .digest("hex");
}

export function isValidAdminSession(session?: string) {
  const email = getAdminEmail();
  const configured = getAdminPassword();
  if (!email || !configured || !session) return false;
  return timingSafeEqual(
    createHash("sha256").update(session).digest(),
    createHash("sha256")
      .update(createAdminSession(email, configured))
      .digest(),
  );
}
