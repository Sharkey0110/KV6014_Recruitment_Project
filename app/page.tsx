import { auth } from "@clerk/nextjs/server"
import { UserButton } from "@clerk/nextjs"

/*
this is the landing page, the first page a signed in user will log into
notice how all pages are called "page.tsx", this is how NextJS is programmed to work, it is "directory based"
each route (pages you can vist) are created by creating a folder in the app directory
within that folder, you need to make a file called "page.tsx" that allows next to automatically find it
*/

export default async function Page() {
  await auth.protect()
  return (
    <main>
      <h1>Welcome to Recruitr</h1>
      <UserButton />
    </main>
  )
}