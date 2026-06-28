"use server";

import { auth } from "../../auth";
import { revalidatePath } from "next/cache";

export async function addToWishlist(productId: string) {
  const session = await auth();

  if (!session?.user) {
    throw new Error("You must be logged in to add to wishlist");
  }


  return { productId, userId: session.user.id };
}