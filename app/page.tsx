import { auth } from "@clerk/nextjs/server"
import { UserButton } from "@clerk/nextjs"

/*
this is the landing page, the first page a signed in user will log into
notice how all pages are called "page.tsx", this is how NextJS is programmed to work, it is "directory based"
each route (pages you can vist) are created by creating a folder in the app directory
within that folder, you need to make a file called "page.tsx" that allows next to automatically find it
*/

/*
This landing page will be a home page, and will act as a minature dashboard, it is quite hard to plan as it will be much different for recruiters and seekers
*/

export default async function homePage() {
  await auth.protect()
  return (
    <main>
      <h1>Welcome to Recruitr</h1>
    </main>
  )
}