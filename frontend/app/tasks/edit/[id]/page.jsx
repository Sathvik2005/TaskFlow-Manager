"use client";

import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import api from "../../../../services/api";
import Navbar from "../../../../components/Navbar";
import ProtectedRoute from "../../../../components/ProtectedRoute";

export default function EditTaskPage() {
  const { id } = useParams();
  const router = useRouter();
  const [form, setForm] = useState({ title: "", description: "", status: "pending" });
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!id) return;
    const fetchTask = async () => {
      try {
        const response = await api.get(`/api/tasks/${id}`);
        setForm(response.data.task);
      } catch (err) {
        setError("Unable to load task");
      } finally {
        setLoading(false);
      }
    };
    fetchTask();
  }, [id]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    setError("");
    try {
      await api.put(`/api/tasks/${id}`, form);
      router.push("/tasks");
    } catch (err) {
      setError(err.response?.data?.message || "Unable to update task");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Loading task...</div>;
  }

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-slate-100">
        <Navbar />
        <main className="max-w-3xl mx-auto px-6 py-10">
          <div className="bg-white rounded-3xl p-8 shadow-lg space-y-6">
            <h1 className="text-2xl font-semibold text-primary">Edit Task</h1>
            {error && <p className="text-sm text-red-600">{error}</p>}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-sm font-medium text-slate-600">Title</label>
                <input
                  name="title"
                  value={form.title}
                  onChange={handleChange}
                  required
                  className="mt-2 w-full px-4 py-3 border rounded-2xl"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-slate-600">Status</label>
                <select
                  name="status"
                  value={form.status}
                  onChange={handleChange}
                  className="mt-2 w-full px-4 py-3 border rounded-2xl"
                >
                  <option value="pending">Pending</option>
                  <option value="in-progress">In Progress</option>
                  <option value="completed">Completed</option>
                </select>
              </div>
              <div>
                <label className="text-sm font-medium text-slate-600">Description</label>
                <textarea
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  rows={4}
                  className="mt-2 w-full px-4 py-3 border rounded-2xl"
                />
              </div>
              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3 rounded-2xl bg-accent text-white font-semibold"
              >
                {submitting ? "Updating..." : "Update task"}
              </button>
            </form>
          </div>
        </main>
      </div>
    </ProtectedRoute>
  );
}
