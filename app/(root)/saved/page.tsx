import { auth } from "@clerk/nextjs/server"

export default async function jobsPage() {
  await auth.protect()
  return (
    <main>
      <h1>saved page</h1>
      <p>cards of jobs go here</p>
    </main>
  )
}