"use server";

import { headers } from "next/headers";
import { revalidatePath } from "next/cache";
import {
  adminConfigured,
  clearFailures,
  createSession,
  destroySession,
  isAdmin,
  loginBlocked,
  recordFailure,
  verifyPassword,
} from "@/lib/admin-auth";
import { setTakeHidden } from "@/lib/takes-visibility";

export interface LoginState {
  error?: string;
}

async function clientIp() {
  const h = await headers();
  /* The hosting proxy appends the real client IP last; earlier entries can be forged */
  return h.get("x-forwarded-for")?.split(",").pop()?.trim() || h.get("x-real-ip") || "unknown";
}

export async function login(_prev: LoginState, formData: FormData): Promise<LoginState> {
  if (!adminConfigured()) return { error: "Admin is not configured on this server." };
  const ip = await clientIp();
  if (loginBlocked(ip)) return { error: "Too many attempts. Try again in 15 minutes." };

  const password = formData.get("password");
  const ok = typeof password === "string" && (await verifyPassword(password));
  if (!ok) {
    recordFailure(ip);
    /* small fixed delay slows down guessing */
    await new Promise((r) => setTimeout(r, 600));
    return { error: "Wrong password." };
  }
  clearFailures(ip);
  await createSession();
  revalidatePath("/admin");
  return {};
}

export async function logout() {
  await destroySession();
  revalidatePath("/admin");
}

export async function toggleTake(formData: FormData) {
  /* Page-level checks don't protect actions: always re-check here */
  if (!(await isAdmin())) throw new Error("Unauthorized");
  const slug = formData.get("slug");
  const hide = formData.get("hide");
  if (typeof slug !== "string" || (hide !== "true" && hide !== "false")) throw new Error("Bad request");

  await setTakeHidden(slug, hide === "true");
  /* Rebuild every page that lists or shows posts */
  revalidatePath("/", "layout");
}
