import { auth } from "@clerk/nextjs/server"

export default async function jobsPage() {
  await auth.protect()
  return (
    <main>
      <h1>application create page</h1>
      <p>form goes here</p>
    </main>
  )
}