import { auth } from "@clerk/nextjs/server"
import OnboardingForm from "./onboarding_form"

export default async function Page() {
  await auth.protect()
  return <OnboardingForm />
}