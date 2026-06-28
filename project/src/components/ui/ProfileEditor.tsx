"use client";

import { useProfileStore } from "@/store";
import { useSession } from "next-auth/react";
import { useEffect, useState } from "react";

export default function ProfileEditor() {
  const { data: session } = useSession();
  const profile = useProfileStore((s) => s.profile);
  const setProfile = useProfileStore((s) => s.setProfile);
  const updateProfile = useProfileStore((s) => s.updateProfile);

  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [saved, setSaved] = useState(false);

  // Seed store from session only once when profile is null
  useEffect(() => {
    if (session?.user && !profile) {
      setProfile({
        name: session.user.name ?? "",
        email: session.user.email ?? "",
        image: session.user.image ?? "",
        orders: [],
        wishlist: [],
      });
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [session?.user?.email]);

  // Sync form fields when profile loads
  useEffect(() => {
    if (profile) {
      setName(profile.name);
      setAddress(profile.address ?? "");
      setPhone(profile.phone ?? "");
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [profile?.email]); // only re-run if the user itself changes, not on every profile update

  function handleSave() {
    updateProfile({ name, address, phone });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  if (!profile) {
    return <div className="h-48 animate-pulse bg-gray-100 rounded-2xl" />;
  }

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 flex flex-col gap-5">
      <h2 className="font-bold text-gray-900 text-lg">Personal Information</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-medium text-gray-600">Full Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="px-3 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            placeholder="Your name"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-medium text-gray-600">
            Email <span className="text-gray-300">(from your account)</span>
          </label>
          <input
            type="email"
            value={profile.email}
            readOnly
            className="px-3 py-2.5 rounded-xl border border-gray-100 bg-gray-50 text-sm text-gray-400 cursor-not-allowed"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-medium text-gray-600">Phone</label>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="px-3 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            placeholder="+1 234 567 8900"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-medium text-gray-600">Address</label>
          <input
            type="text"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            className="px-3 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            placeholder="123 Main St, City"
          />
        </div>
      </div>

      <button
        onClick={handleSave}
        className={`self-start px-6 py-2.5 rounded-xl text-sm font-semibold transition
          ${saved
            ? "bg-green-500 text-white"
            : "bg-indigo-600 text-white hover:bg-indigo-700"
          }`}
      >
        {saved ? "✓ Saved!" : "Save Changes"}
      </button>
    </div>
  );
}