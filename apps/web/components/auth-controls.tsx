"use client";

import { signOut } from "next-auth/react";

export function AuthControls() {
  return (
    <button className="auth-action-button" type="button" onClick={() => signOut()}>
      Sign Out
    </button>
  );
}
