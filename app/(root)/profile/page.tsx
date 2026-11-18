import { prisma } from "@/lib/prisma";
import { UserButton } from "@clerk/nextjs";
import { auth, currentUser } from "@clerk/nextjs/server";
import Link from "next/link";

export default async function ProfilePage() {
  await auth.protect();

  const user = await currentUser();
  const { userId } = await auth()
  if (!userId) throw new Error("Unauthorized");

  const email = user?.emailAddresses[0]?.emailAddress;

  const cv = await prisma.cv.findUnique({
    where: { clerkId: userId }, select: { _count: { select: { skills: true, experiences: true, education: true}}}
  });

  return (
    <main className="mx-auto min-h-screen max-w-4xl px-6 py-12">
      <header className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Profile page</h1>
            <p className="mt-2 text-gray-600">
              Manage your account and CV
            </p>
          </div>

          <UserButton />
        </div>
      </header>

      <section className="mb-8 rounded-xl border border-gray-200 p-6">
        <h2 className="mb-4 text-xl font-semibold">Account Information</h2>

        <div>
          <p className="text-sm text-gray-500">Email address</p>
          <p className="mt-1 font-medium">
            {email ?? "No email address available"}
          </p>
        </div>
      </section>

      <section className="rounded-xl border border-gray-200 p-6">
        <h2 className="text-xl font-semibold">My CV</h2>
        <p className="mt-2 text-gray-600">
          View or edit your CV to keep your profile up to date
        </p>

        <div className="mt-6 flex flex-wrap gap-4">
          <button>
            <Link href={`/profile/${userId}`} className="text-white">
              View CV
            </Link>
          </button>

          <button>
            <Link href={`/profile/${userId}/edit`} className="text-white">
              Edit CV
            </Link>
          </button>
        </div>
      </section>
    </main>
  );
}