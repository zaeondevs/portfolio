import type { Metadata } from "next";
import { connection } from "next/server";
import { adminConfigured, isAdmin } from "@/lib/admin-auth";
import { getHiddenSlugs } from "@/lib/takes-visibility";
import { TAKES } from "@/lib/takes";
import { logout, toggleTake } from "./actions";
import { LoginForm } from "./login-form";

export const metadata: Metadata = {
  title: "Admin",
  robots: { index: false, follow: false },
};

export default async function AdminPage() {
  /* Always render per request: never serve a prerendered (or cached) admin page */
  await connection();
  const configured = adminConfigured();
  const signedIn = configured && (await isAdmin());

  return (
    <section style={{ padding: "7.5rem 0 5rem" }}>
      <div className="container-narrow section-content">
        <p className="eyebrow">ADMIN</p>
        <h1 style={{ fontSize: "clamp(2rem, 5vw, 2.8rem)", fontWeight: 800, letterSpacing: "-0.03em", margin: "0.4rem 0 1.5rem" }}>
          Posts
        </h1>

        {!configured && (
          <p style={{ color: "var(--text-muted)", lineHeight: 1.7 }}>
            The admin panel is locked because ADMIN_PASSWORD_HASH and ADMIN_SESSION_SECRET are not set on this server.
          </p>
        )}

        {configured && !signedIn && <LoginForm />}

        {signedIn && <PostList />}
      </div>
    </section>
  );
}

async function PostList() {
  const hidden = await getHiddenSlugs();

  return (
    <>
      <p style={{ color: "var(--text-muted)", marginBottom: "1.5rem" }}>
        {TAKES.length - hidden.size} of {TAKES.length} posts are live. Changes apply to the whole site immediately.
      </p>
      <ul className="admin-list">
        {TAKES.map((take) => {
          const isHidden = hidden.has(take.slug);
          return (
            <li key={take.slug} className="admin-row" data-hidden={isHidden}>
              <div style={{ minWidth: 0 }}>
                <p className="admin-row__title">{take.title}</p>
                <p className="admin-row__meta">
                  {take.date} · {take.tag} · {isHidden ? "Hidden" : "Live"}
                </p>
              </div>
              <form action={toggleTake}>
                <input type="hidden" name="slug" value={take.slug} />
                <input type="hidden" name="hide" value={isHidden ? "false" : "true"} />
                <button
                  type="submit"
                  className="admin-switch"
                  role="switch"
                  aria-checked={!isHidden}
                  aria-label={`${isHidden ? "Show" : "Hide"} “${take.title}”`}
                >
                  <span className="admin-switch__knob" />
                </button>
              </form>
            </li>
          );
        })}
      </ul>
      <form action={logout} style={{ marginTop: "2rem" }}>
        <button type="submit" className="back-link" style={{ background: "none", border: "none", cursor: "pointer", padding: 0 }}>
          Sign out
        </button>
      </form>
    </>
  );
}
