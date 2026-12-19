"use client";

import { useActionState } from "react";
import { login, type LoginState } from "./actions";

export function LoginForm() {
  const [state, action, pending] = useActionState<LoginState, FormData>(login, {});

  return (
    <form action={action} className="admin-login">
      <label htmlFor="admin-password" className="eyebrow">
        Password
      </label>
      <input
        id="admin-password"
        name="password"
        type="password"
        autoComplete="current-password"
        required
        maxLength={256}
        className="admin-input"
      />
      <button type="submit" className="nav-cta" disabled={pending}>
        {pending ? "Checking…" : "Sign in"}
      </button>
      {state.error && (
        <p role="alert" className="admin-error">
          {state.error}
        </p>
      )}
    </form>
  );
}
