"use client";

import { signIn, signOut } from "next-auth/react";

export function SignInButton({ compact = false }) {
  return (
    <button
      type="button"
      onClick={() => signIn("github", { callbackUrl: "/dashboard" })}
      className={compact ? "button button-dark button-small" : "button button-dark"}
    >
      <span className="github-dot" aria-hidden="true">GH</span>
      Continue with GitHub
    </button>
  );
}

export function SignOutButton() {
  return (
    <button
      type="button"
      onClick={() => signOut({ callbackUrl: "/" })}
      className="nav-signout"
    >
      Sign out
      <span aria-hidden="true">↗</span>
    </button>
  );
}
