import { auth } from "@clerk/nextjs/server"

export default async function jobsPage() {
  await auth.protect()
  return (
    <main>
      <h1>Jobs page</h1>
      <p>some filter bars go here</p>
      <p>cards of jobs go here</p>
    </main>
  )
}