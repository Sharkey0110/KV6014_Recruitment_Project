import { ClerkProvider } from "@clerk/nextjs"
import { currentUser } from "@clerk/nextjs/server"
import NavBar from "@/components/shared/NavBar"

/*
The layout page is the top level page on the application, imagine every other page being slotted inside the layout page
everything you add or move in the layout page will be altered in every page that is slotted inside of it
this makes it really good for adding side/bottom bars
*/

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const user = await currentUser();
  return (
    <ClerkProvider>
      <html lang="en">
        <body className=" flex flex-col justify-between h-screen">
          <NavBar userId={user!.id} />
          {children}
          <p>bottom bar or side bar in desktop will go here</p>
        </body>
      </html>
    </ClerkProvider>
  )
}