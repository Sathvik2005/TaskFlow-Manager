"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import api from "../services/api";

export default function ProtectedRoute({ children }) {
  const router = useRouter();
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        await api.get("/api/auth/me");
        setChecking(false);
      } catch (error) {
        router.replace("/login");
      }
    };
    fetchProfile();
  }, [router]);

  if (checking) {
    return <div className="min-h-screen flex items-center justify-center">Checking session...</div>;
  }

  return <>{children}</>;
}
