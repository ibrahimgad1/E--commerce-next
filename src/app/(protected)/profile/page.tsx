import Navbar from "@/components/layout/Navbar";
import ProfileHeader from "@/components/ui/ProfileHeader";
import ProfileEditor from "@/components/ui/ProfileEditor";
import OrderHistory from "@/components/ui/OrderHistory";
import WishlistGrid from "@/components/ui/WishlistGrid";

export default function ProfilePage() {
  return (
    <>
      <Navbar />

      <main className="max-w-4xl mx-auto px-4 py-10 flex flex-col gap-6">

        {/* Server component — reads session */}
        <ProfileHeader />

        {/* Client component — editable form, syncs to Zustand */}
        <ProfileEditor />

        {/* Client component — reads orders from Zustand store */}
        <OrderHistory />

        {/* Client component — reads wishlist from Zustand store */}
        <WishlistGrid />

      </main>
    </>
  );
}