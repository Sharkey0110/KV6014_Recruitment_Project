"use server"

import { auth, clerkClient } from "@clerk/nextjs/server"

export async function completeOnboarding() {
  const { userId } = await auth.protect()

  const client = await clerkClient()
  await client.users.updateUserMetadata(userId, {
    publicMetadata: { onboardingComplete: true },
  })
  return { ok: true }
}