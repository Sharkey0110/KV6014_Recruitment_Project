import { UserButton } from "@clerk/nextjs";
import Navbar from "@/components/shared/Navbar";
import { auth } from "@clerk/nextjs/server";
import { navByRole } from "@/constants";

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const { sessionClaims } = await auth();
  const role = sessionClaims?.metadata?.role;
  const items = (role && navByRole[role]) || [{href: "/", label: "Home"}]

  return (
    <div className="flex min-h-screen flex-col">
      <div className="flex flex-1">
        <Navbar items={items} />
      </div>
      <main className="flex-1 p-6">{children}</main>
    </div>
  );
}