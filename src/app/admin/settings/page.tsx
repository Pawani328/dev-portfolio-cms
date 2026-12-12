"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { adminPath } from "@/lib/admin-path";

export default function AdminSettings() {
  const [error, setError] = useState("");
  const router = useRouter();

  async function logout() {
    try {
      const response = await fetch("/api/admin/logout", { method: "POST" });
      if (!response.ok) throw new Error();
      router.replace(adminPath);
      router.refresh();
    } catch {
      setError("Could not sign out. Try again.");
    }
  }

  return (
    <div className="cms-page">
      <h1>Settings</h1>
      <button type="button" className="button button-outline" onClick={logout}>Sign out</button>
      {error && <p role="alert">{error}</p>}
    </div>
  );
}
