"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import api from "../../services/api";

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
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
      await api.post("/api/auth/register", form);
      router.push('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || "Unable to register");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-900 px-4">
      <form onSubmit={handleSubmit} className="bg-white rounded-3xl shadow-2xl w-full max-w-md p-8 space-y-6">
        <h1 className="text-2xl font-semibold text-primary">Create your account</h1>
        {error && <p className="text-sm text-red-600">{error}</p>}
        <div className="space-y-4">
          <label className="block text-sm font-medium text-slate-600">
            Name
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              required
              className="mt-2 w-full px-4 py-3 border rounded-2xl focus:outline-none focus:ring-2 focus:ring-accent"
            />
          </label>
          <label className="block text-sm font-medium text-slate-600">
            Email
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
              className="mt-2 w-full px-4 py-3 border rounded-2xl focus:outline-none focus:ring-2 focus:ring-accent"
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
              className="mt-2 w-full px-4 py-3 border rounded-2xl focus:outline-none focus:ring-2 focus:ring-accent"
            />
          </label>
        </div>
        <button
          type="submit"
          disabled={loading}
          className="w-full py-3 rounded-2xl bg-primary text-white font-semibold hover:bg-slate-800 transition"
        >
          {loading ? "Creating account..." : "Create account"}
        </button>
        <p className="text-xs text-center text-slate-500">
          Already registered?{' '}
          <Link href="/login" className="text-accent font-semibold">
            Login
          </Link>
        </p>
      </form>
    </div>
  );
}
