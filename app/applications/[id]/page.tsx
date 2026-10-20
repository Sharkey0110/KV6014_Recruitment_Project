import { auth } from "@clerk/nextjs/server"

export default async function jobsPage() {
  await auth.protect()
  return (
    <main>
      <h1>Applications page</h1>
      <p>this will show all applications you have created and sent as as a recruiter</p>
    </main>
  )
}