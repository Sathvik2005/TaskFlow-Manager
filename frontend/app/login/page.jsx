"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import Link from "next/link";
import api from "../../services/api";

const TEST_CREDENTIALS = {
  email: "assessor@taskflow.dev",
  password: "Test@12345",
};

const showDemoCredentials = process.env.NODE_ENV !== "production";

export default function LoginPage() {
  const router = useRouter();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError("");
    try {
      await api.post("/api/auth/login", form);
      router.push('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || "Unable to login");
    } finally {
      setLoading(false);
    }
  };

  const applyTestCredentials = () => {
    setForm(TEST_CREDENTIALS);
    setError("");
  };

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_20%_20%,#1d4ed8_0%,#0f172a_35%,#020617_100%)] px-4 py-10">
      <div className="mx-auto grid min-h-[88vh] max-w-5xl items-center gap-6 lg:grid-cols-2">
        <section className="rounded-3xl border border-white/10 bg-white/5 p-8 text-white backdrop-blur-sm">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-sky-300">TaskFlow Access</p>
          <h1 className="mt-4 text-4xl font-bold leading-tight">Welcome back to your secure workspace</h1>
          <p className="mt-4 text-sm text-slate-200">
            Sessions are protected with JWT stored in HttpOnly cookies.
          </p>
          {showDemoCredentials && (
            <div className="mt-8 rounded-2xl border border-sky-300/40 bg-sky-900/20 p-4 text-sm">
              <p className="font-semibold text-sky-200">Test Credentials</p>
              <p className="mt-1 text-slate-100">Email: {TEST_CREDENTIALS.email}</p>
              <p className="text-slate-100">Password: {TEST_CREDENTIALS.password}</p>
              <button
                type="button"
                onClick={applyTestCredentials}
                className="mt-3 rounded-xl bg-sky-400 px-4 py-2 text-xs font-semibold text-slate-900 transition hover:bg-sky-300"
              >
                Use test credentials
              </button>
            </div>
          )}
        </section>

        <form onSubmit={handleSubmit} className="w-full rounded-3xl bg-white p-8 shadow-2xl sm:p-10">
          <h2 className="text-2xl font-semibold text-primary">Sign in</h2>
          <p className="mt-1 text-sm text-slate-500">Enter your account details to continue.</p>
          {error && <p className="mt-4 rounded-xl bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}
          <div className="mt-6 space-y-4">
            <label className="block text-sm font-medium text-slate-600">
              Email
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                required
                className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                placeholder="assessor@taskflow.dev"
              />
            </label>
            <label className="block text-sm font-medium text-slate-600">
              Password
              <input
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                required
                className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                placeholder="Enter your password"
              />
            </label>
          </div>
          <button
            type="submit"
            disabled={loading}
            className="mt-6 w-full rounded-2xl bg-primary py-3 font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {loading ? "Signing in..." : "Sign in securely"}
          </button>
          <p className="mt-4 text-center text-xs text-slate-500">
            Need an account?{" "}
            <Link href="/register" className="font-semibold text-accent">
              Register
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
