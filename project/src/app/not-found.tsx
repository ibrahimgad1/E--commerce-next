import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-4 text-center px-4">
      <p className="text-6xl">🔍</p>
      <h1 className="text-2xl font-bold text-gray-900">Page not found</h1>
      <p className="text-gray-500 text-sm max-w-xs">
        The page you're looking for doesn't exist or was moved.
      </p>
      <Link
        href="/"
        className="mt-2 px-6 py-3 bg-indigo-600 text-white rounded-xl text-sm font-semibold hover:bg-indigo-700 transition"
      >
        Back to home
      </Link>
    </main>
  );
}