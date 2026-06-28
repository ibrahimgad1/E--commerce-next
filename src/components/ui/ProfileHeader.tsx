
import Image from "next/image";
import { handleSignOut } from "@/lib/auth-actions";
import { auth } from "../../../auth";

export default async function ProfileHeader() {
  const session = await auth();
  const user = session?.user;

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 flex items-center gap-5">
      {/* Avatar */}
      <div className="relative w-16 h-16 shrink-0">
        {user?.image ? (
          <Image
            src={user.image}
            alt={user.name ?? "User"}
            fill
            className="rounded-full object-cover border-2 border-indigo-100"
          />
        ) : (
          <div className="w-16 h-16 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold text-2xl">
            {user?.name?.[0] ?? "U"}
          </div>
        )}
      </div>

      {/* Info */}
      <div className="flex flex-col gap-0.5 flex-1">
        <h1 className="text-xl font-bold text-gray-900">
          {user?.name ?? "User"}
        </h1>
        <p className="text-sm text-gray-400">{user?.email}</p>
        <p className="text-xs text-gray-300 mt-1">
          Signed in with OAuth
        </p>
      </div>

      {/* Sign out */}
      <form action={handleSignOut}>
        <button
          type="submit"
          className="text-sm text-red-400 hover:text-red-500 font-medium transition px-4 py-2 rounded-xl border border-red-100 hover:bg-red-50"
        >
          Sign out
        </button>
      </form>
    </div>
  );
}