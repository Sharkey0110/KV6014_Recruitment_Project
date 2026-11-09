"use server";

import { auth, clerkClient } from "@clerk/nextjs/server";

export async function completeOnboarding(role: string) {
  const { userId } = await auth();
  if (!userId) return { error: "Not signed in." };

  if (role !== "job_seeker" && role !== "recruiter") {
    return { error: "Please choose a role." };
  }

  try {
    const client = await clerkClient();
    await client.users.updateUserMetadata(userId, {
      publicMetadata: { onboardingComplete: true, role },
    });
    return { success: true };
  } catch {
    return { error: "Something went wrong. Please try again." };
  }
}