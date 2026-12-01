
"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const supabase = createClient();
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleLogin(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setLoading(true);

    const { error: loginError } =
      await supabase.auth.signInWithPassword({
        email,
        password,
      });

    if (loginError) {
      setError("البريد الإلكتروني أو كلمة المرور غير صحيحة");
      setLoading(false);
      return;
    }

    const { data: userData } = await supabase.auth.getUser();

    if (!userData.user) {
      setError("تعذر التحقق من الحساب");
      setLoading(false);
      return;
    }

    const { data: profile, error: profileError } = await supabase
      .from("profiles")
      .select("role")
      .eq("id", userData.user.id)
      .single();

    if (profileError || profile?.role !== "admin") {
      await supabase.auth.signOut();
      setError("هذا الحساب ليس حساب مدير");
      setLoading(false);
      return;
    }

    router.replace("/admin");
    router.refresh();
  }

  return (
    <main
      className="container"
      style={{ maxWidth: 430, padding: "70px 0" }}
    >
      <div className="card">
        <h1 style={{ marginBottom: 10 }}>
          تسجيل دخول سُفرتي
        </h1>

        <p style={{ color: "#9ba9bd", marginBottom: 25 }}>
          لوحة الإدارة المركزية
        </p>

        <form onSubmit={handleLogin}>
          <label>البريد الإلكتروني</label>

          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={fieldStyle}
          />

          <label>كلمة المرور</label>

          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={fieldStyle}
          />

          {error && (
            <p style={{ color: "#ff6464", marginBottom: 15 }}>
              {error}
            </p>
          )}

          <button
            className="primary-button"
            disabled={loading}
            type="submit"
          >
            {loading ? "جارٍ تسجيل الدخول..." : "تسجيل الدخول"}
          </button>
        </form>
      </div>
    </main>
  );
}

const fieldStyle = {
  display: "block",
  width: "100%",
  padding: 13,
  margin: "10px 0 20px",
  borderRadius: 9,
  border: "1px solid #243149",
  background: "#111a2b",
  color: "white",
  fontFamily: "inherit",
};
