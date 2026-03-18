"use client";

import { useCallback, useEffect, useState } from "react";
import Navbar from "../../components/Navbar";
import ProtectedRoute from "../../components/ProtectedRoute";
import TaskCard from "../../components/TaskCard";
import api from "../../services/api";
import Link from "next/link";

export default function TasksPage() {
  const [tasksData, setTasksData] = useState({ tasks: [], meta: {} });
  const [filters, setFilters] = useState({ search: "", status: "", page: 1, limit: 10 });
  const [loading, setLoading] = useState(false);

  const loadTasks = useCallback(async () => {
    setLoading(true);
    try {
      const response = await api.get("/api/tasks", { params: filters });
      setTasksData(response.data);
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    loadTasks();
  }, [loadTasks]);

  const handleDelete = async (id) => {
    if (!confirm("Delete task?")) return;
    await api.delete(`/api/tasks/${id}`);
    loadTasks();
  };

  const totalPages = tasksData.meta?.pages || 1;

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-slate-100">
        <Navbar />
        <main className="max-w-5xl mx-auto px-6 py-10 space-y-6">
          <section className="flex items-center justify-between">
            <h1 className="text-3xl font-semibold text-primary">Tasks</h1>
            <Link href="/tasks/create" className="px-5 py-2 rounded-full bg-accent text-white text-sm font-semibold">
              New Task
            </Link>
          </section>

          <div className="bg-white p-5 rounded-2xl shadow-sm space-y-4">
            <div className="grid gap-3 md:grid-cols-3">
              <input
                type="text"
                placeholder="Search"
                value={filters.search}
                onChange={(event) =>
                  setFilters((prev) => ({ ...prev, search: event.target.value, page: 1 }))
                }
                className="px-4 py-3 border rounded-2xl"
              />
              <select
                value={filters.status}
                onChange={(event) =>
                  setFilters((prev) => ({ ...prev, status: event.target.value, page: 1 }))
                }
                className="px-4 py-3 border rounded-2xl"
              >
                <option value="">All statuses</option>
                <option value="pending">Pending</option>
                <option value="in-progress">In Progress</option>
                <option value="completed">Completed</option>
              </select>
              <select
                value={filters.limit}
                onChange={(event) =>
                  setFilters((prev) => ({ ...prev, limit: Number(event.target.value), page: 1 }))
                }
                className="px-4 py-3 border rounded-2xl"
              >
                <option value="5">5 per page</option>
                <option value="10">10 per page</option>
                <option value="15">15 per page</option>
              </select>
            </div>
          </div>

          {loading && <p className="text-center text-slate-500">Loading tasks...</p>}
          <div className="space-y-3">
            {tasksData.tasks.map((task) => (
              <TaskCard key={task._id} task={task} onDelete={handleDelete} />
            ))}
          </div>

          {totalPages > 1 && (
            <div className="flex justify-between bg-white p-4 rounded-2xl shadow-sm">
              <button
                disabled={filters.page <= 1}
                onClick={() => setFilters((prev) => ({ ...prev, page: prev.page - 1 }))}
                className="px-4 py-2 bg-slate-100 rounded-2xl"
              >
                Previous
              </button>
              <p className="text-sm text-slate-500">
                Page {filters.page} of {totalPages}
              </p>
              <button
                disabled={filters.page >= totalPages}
                onClick={() => setFilters((prev) => ({ ...prev, page: prev.page + 1 }))}
                className="px-4 py-2 bg-slate-100 rounded-2xl"
              >
                Next
              </button>
            </div>
          )}
        </main>
      </div>
    </ProtectedRoute>
  );
}
