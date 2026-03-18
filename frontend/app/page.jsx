import Link from "next/link";

export default function HomePage() {
  return (
    <main className="min-h-screen flex flex-col justify-center items-center px-6 py-16 bg-gradient-to-b from-slate-900 to-slate-800 text-white">
      <div className="max-w-3xl text-center">
        <p className="text-sm uppercase tracking-[0.4em] text-accent">Task Management</p>
        <h1 className="text-5xl font-semibold mt-4">Stay focused. Ship faster.</h1>
        <p className="mt-6 text-lg text-slate-300">
          TaskFlow Manager pairs a secure Express API with a polished Next.js experience. Sign up, manage, and visualize personal
          objectives while JWT cookies keep sessions locked down.
        </p>
        <div className="mt-8 flex gap-4 justify-center">
          <Link href="/login" className="px-6 py-3 rounded-full bg-white text-slate-900 font-semibold">
            Login
          </Link>
          <Link href="/register" className="px-6 py-3 rounded-full border border-white text-white font-semibold">
            Register
          </Link>
        </div>
      </div>
    </main>
  );
}
