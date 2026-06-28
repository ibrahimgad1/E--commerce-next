import { Suspense } from "react";
import OAuthButtons from "@/components/auth/OAuthButtons";
import Link from "next/link";

export default function LoginPage() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-sm bg-white rounded-2xl shadow-lg p-8 flex flex-col gap-6">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900">Welcome back</h1>
          <p className="mt-1 text-sm text-gray-500">Sign in to continue</p>
        </div>

        <Suspense fallback={<div className="h-24 animate-pulse bg-gray-100 rounded-xl" />}>
          <OAuthButtons mode="login" />
        </Suspense>

        <div className="text-center text-sm text-gray-500">
          No account?{" "}
          <Link href="/register" className="font-medium text-indigo-600 hover:text-indigo-500">
            Create one →
          </Link>
        </div>
      </div>
    </main>
  );
}