"use server";

import { signIn, signOut } from "../../auth";

export async function signInWithGoogle(callbackUrl?: string) {
  await signIn("google", { redirectTo: callbackUrl ?? "/" });
}

export async function signInWithFacebook(callbackUrl?: string) {
  await signIn("facebook", { redirectTo: callbackUrl ?? "/" });
}

export async function handleSignOut() {
  await signOut({ redirectTo: "/" });
}