import { UserButton } from "@clerk/nextjs";
import { auth } from "@clerk/nextjs/server";

export default async function profilePage(){
  await auth.protect()

  return(
    <main>
      <h1>Profile page</h1>
      <UserButton />
      <p>View CV edit cv</p>
      <p>standard other settings</p>
    </main>
  )
}