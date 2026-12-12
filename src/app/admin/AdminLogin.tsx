"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminLogin({ configured }: { configured: boolean }) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  const router = useRouter();

  async function login(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setError("");

    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      if (!response.ok) throw new Error("Invalid password.");
      setPassword("");
      router.refresh();
    } catch (error) {
      setError(error instanceof Error ? error.message : "Sign-in failed.");
    } finally {
      setPending(false);
    }
  }

  return (
    <main className="cms-login">
      <h1>Portfolio CMS</h1>
      {configured ? (
        <form onSubmit={login} className="cms-form">
          <label htmlFor="admin-password">Password</label>
          <input id="admin-password" type="password" autoComplete="current-password" value={password} onChange={event => setPassword(event.target.value)} required />
          {error && <p role="alert">{error}</p>}
          <button className="button button-primary" disabled={pending}>{pending ? "Signing in…" : "Sign in"}</button>
        </form>
      ) : <p>Set the ADMIN_PASSWORD environment variable to enable the portfolio CMS.</p>}
    </main>
  );
}
