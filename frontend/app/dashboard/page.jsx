"use client";

import { useCallback, useEffect, useState } from "react";
import Navbar from "../../components/Navbar";
import ProtectedRoute from "../../components/ProtectedRoute";
import TaskCard from "../../components/TaskCard";
import api from "../../services/api";
import Link from "next/link";

const pageSizeOptions = [5, 10, 15];

export default function DashboardPage() {
  const [tasksData, setTasksData] = useState({ tasks: [], meta: {} });
  const [filters, setFilters] = useState({ search: "", status: "", page: 1, limit: 10 });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const loadTasks = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const response = await api.get("/api/tasks", { params: filters });
      setTasksData(response.data);
    } catch (err) {
      setError("Unable to load tasks");
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    loadTasks();
  }, [loadTasks]);

  const handleDelete = async (id) => {
    if (!confirm("Delete this task?")) return;
    try {
      await api.delete(`/api/tasks/${id}`);
      loadTasks();
    } catch (err) {
      console.error(err);
    }
  };

  const resetFilters = () => {
    setFilters({ search: "", status: "", page: 1, limit: filters.limit });
  };

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-slate-100">
        <Navbar />
        <main className="max-w-5xl mx-auto px-6 py-10 space-y-6">
          <section className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">Securely encrypted task data</p>
              <h1 className="text-3xl font-semibold text-primary">Dashboard</h1>
            </div>
            <Link href="/tasks/create" className="px-5 py-2 rounded-full bg-accent text-white text-sm font-semibold">
              Create Task
            </Link>
          </section>

          <section className="bg-white p-5 rounded-2xl shadow-sm space-y-4">
            <div className="grid gap-3 md:grid-cols-3">
              <input
                type="text"
                value={filters.search}
                onChange={(event) => setFilters((prev) => ({ ...prev, search: event.target.value, page: 1 }))}
                placeholder="Search tasks"
                className="px-4 py-3 border rounded-2xl"
              />
              <select
                value={filters.status}
                onChange={(event) => setFilters((prev) => ({ ...prev, status: event.target.value, page: 1 }))}
                className="px-4 py-3 border rounded-2xl"
              >
                <option value="">All statuses</option>
                <option value="pending">Pending</option>
                <option value="in-progress">In Progress</option>
                <option value="completed">Completed</option>
              </select>
              <select
                value={filters.limit}
                onChange={(event) => setFilters((prev) => ({ ...prev, limit: Number(event.target.value), page: 1 }))}
                className="px-4 py-3 border rounded-2xl"
              >
                {pageSizeOptions.map((size) => (
                  <option key={size} value={size}>
                    {size} per page
                  </option>
                ))}
              </select>
            </div>
            <div className="flex justify-between text-sm text-slate-500">
              <p>Showing {tasksData.tasks.length} of {tasksData.meta?.total || 0} tasks</p>
              <button onClick={resetFilters} className="text-accent font-semibold">
                Reset filters
              </button>
            </div>
          </section>

          <section className="space-y-4">
            {loading && <p className="text-center text-slate-500">Loading tasks...</p>}
            {error && <p className="text-center text-red-600">{error}</p>}
            {!loading && tasksData.tasks.length === 0 && (
              <div className="rounded-2xl border border-dashed border-slate-300 p-6 text-center text-slate-500">
                No tasks yet — create one to get started.
              </div>
            )}
            <div className="space-y-3">
              {tasksData.tasks.map((task) => (
                <TaskCard key={task._id} task={task} onDelete={handleDelete} />
              ))}
            </div>
          </section>

          {tasksData.meta?.pages > 1 && (
            <section className="flex items-center justify-between bg-white p-4 rounded-2xl shadow-sm">
              <button
                disabled={filters.page <= 1}
                onClick={() => setFilters((prev) => ({ ...prev, page: prev.page - 1 }))}
                className="px-4 py-2 bg-slate-100 rounded-2xl"
              >
                Previous
              </button>
              <p className="text-sm text-slate-500">
                Page {filters.page} / {tasksData.meta?.pages}
              </p>
              <button
                disabled={filters.page >= (tasksData.meta.pages || 1)}
                onClick={() => setFilters((prev) => ({ ...prev, page: prev.page + 1 }))}
                className="px-4 py-2 bg-slate-100 rounded-2xl"
              >
                Next
              </button>
            </section>
          )}
        </main>
      </div>
    </ProtectedRoute>
  );
}
