"use client"

/*
The onboarding page has clerk logic combines server side and client side components
(server side means everything is created elsewhere and the finished product is created on your screen)
(client side means the majority of the code is ran on your device and only small amounts of data are sent back to the server)
the main thing you need to know is that everything the user sees is in the return statement, so when we need to add onboarding details
such as "are you a recruiter or a seeker" it will go there
*/

import { useState } from "react"
import { useSession, useUser } from "@clerk/nextjs"
import { completeOnboarding } from "./_actions"

export default function OnboardingForm() {
  const { user } = useUser()
  const { session } = useSession()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  async function finish() {
    setLoading(true)
    setError("")
    try {
      await completeOnboarding()
      await user?.reload()
      await session?.getToken({ skipCache: true })
      window.location.href = "/"
    } catch (e) {
      console.error(e)
      setError("Could not finish onboarding, please try again.")
      setLoading(false)
    }
  }

  return (
    <main>
      <h1>Onboarding</h1>
      {/*onboarding fields go here */}
      <button onClick={finish} disabled={loading}>
        {loading ? "Saving..." : "Finish"}
      </button>
      {error && <p>{error}</p>}
    </main>
  )
}