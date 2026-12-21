"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminLoginPage() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setError("");
    const password = String(new FormData(event.currentTarget).get("password") ?? "");
    const res = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ password }),
    });
    if (res.ok) {
      router.push("/admin");
      router.refresh();
    } else {
      setError("كلمة السر غلط");
      setBusy(false);
    }
  }

  return (
    <div style={{ minHeight: "100vh", display: "grid", placeItems: "center", padding: 20 }}>
      <form className="admin-card form" onSubmit={onSubmit} style={{ width: "min(420px, 100%)" }}>
        <h3>لوحة تحكم حِباكة</h3>
        {error && <div className="form-error">{error}</div>}
        <div className="field">
          <label htmlFor="password">كلمة السر</label>
          <input id="password" name="password" type="password" required autoFocus />
        </div>
        <button className="btn btn--block" type="submit" disabled={busy}>
          {busy ? "بندخل…" : "دخول"}
        </button>
      </form>
    </div>
  );
}
