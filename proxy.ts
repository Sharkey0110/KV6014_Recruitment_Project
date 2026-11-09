import { clerkMiddleware } from "@clerk/nextjs/server"
import { NextResponse } from "next/server"

export default clerkMiddleware(async (auth, req) => {
  const path = req.nextUrl.pathname

  // Public pages
  if (path.startsWith("/sign-in") || path.startsWith("/sign-up")) return

  const { isAuthenticated, sessionClaims, redirectToSignIn } = await auth()

  // Early redirect for signed-out users (convenience only, pages still check)
  if (!isAuthenticated) return redirectToSignIn({ returnBackUrl: req.url })

  const onboarded = sessionClaims?.metadata?.onboardingComplete
  const isOnboarding = path.startsWith("/onboarding")

  if (
  !onboarded &&
  !isOnboarding &&
  !path.startsWith("/profile") &&
  !path.startsWith("/jobs") &&
  !path.startsWith("/saved")
) {
  return NextResponse.redirect(new URL("/onboarding", req.url))
}
  if (onboarded && isOnboarding) {
    return NextResponse.redirect(new URL("/", req.url))
  }
})

export const config = {
  matcher: [
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    "/(api|trpc)(.*)",
  ],
}