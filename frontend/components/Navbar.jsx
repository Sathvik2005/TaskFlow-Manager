"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import api from "../services/api";

export default function Navbar() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleLogout = async () => {
    setLoading(true);
    try {
      await api.post("/api/auth/logout");
      router.push("/login");
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <header className="bg-white shadow-sm px-6 py-4 flex justify-between items-center">
      <Link href="/dashboard" className="font-semibold text-lg text-primary">
        TaskFlow
      </Link>
      <nav className="flex gap-4 text-sm text-slate-500">
        <Link href="/dashboard" className="hover:text-accent transition">
          Dashboard
        </Link>
        <Link href="/tasks" className="hover:text-accent transition">
          Tasks
        </Link>
        <button
          onClick={handleLogout}
          disabled={loading}
          className="text-sm font-medium text-red-600 hover:text-red-800"
        >
          {loading ? "Logging out..." : "Logout"}
        </button>
      </nav>
    </header>
  );
}
