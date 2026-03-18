"use client";

import Link from "next/link";

const STATUS_STYLES = {
  pending: "bg-amber-100 text-amber-800",
  "in-progress": "bg-sky-100 text-sky-800",
  completed: "bg-emerald-100 text-emerald-800",
};

export default function TaskCard({ task, onDelete }) {
  return (
    <div className="bg-white shadow-sm rounded-xl p-5 flex flex-col gap-3">
      <div className="flex justify-between">
        <h3 className="text-lg font-semibold text-primary">{task.title}</h3>
        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${STATUS_STYLES[task.status]}`}>
          {task.status.replace("-", " ")}
        </span>
      </div>
      <p className="text-slate-600 text-sm h-12 overflow-hidden text-ellipsis">{task.description}</p>
      <div className="flex justify-between text-xs text-slate-400">
        <p>Created {new Date(task.createdAt).toLocaleDateString()}</p>
        <div className="flex gap-2">
          <Link href={`/tasks/edit/${task._id}`} className="text-blue-600 hover:underline">
            Edit
          </Link>
          <button type="button" onClick={() => onDelete(task._id)} className="text-red-600 hover:underline">
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
