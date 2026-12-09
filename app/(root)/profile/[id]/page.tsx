import Link from "next/link";
import { auth } from "@clerk/nextjs/server";
import { notFound, redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { EMPLOYMENT_TYPES, EDUCATION_LEVELS, labelFor } from "@/lib/cvOptions";
import { JobView } from "@/components/shared/JobSection";
import { EducationView } from "@/components/shared/EducationSection";
import { Suspense } from "react";
import { connection } from "next/server";



const formatMonth = (d: Date) =>
  d.toLocaleDateString("en-GB", { month: "short", year: "numeric" });

export default function ViewCvPage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <Suspense fallback={<p className="p-6">Loading CV...</p>}>
      <CvContent params={params} />
    </Suspense>
  );
}

async function CvContent({ params }: { params: Promise<{ id: string }> }) {
  await connection();
  const { id } = await params;
  const { userId } = await auth();

  const cv = await prisma.cv.findUnique({
    where: { clerkId: id },
    include: {
      skills: { include: { skill: true }, orderBy: { skill: { name: "asc" } } },
      experiences: {
        include: { jobTitle: true, company: true, skills: { include: { skill: true } } },
        orderBy: { startDate: "desc" },
      },
      education: { include: { institution: true, field: true }, orderBy: { startYear: "desc" } },
      certifications: { include: { certification: true } },
    },
  });

  const isOwner = userId === id;

  if (!cv) {
    if (isOwner) redirect(`/profile/${id}/edit`);
    notFound();                                
  }

return (
  <main className="max-w-6xl">
    <section className="card flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
      <div>
        <h1>{cv.fullName}</h1>
        {cv.email && <p>{cv.email}</p>}
        {cv.phone && <p>{cv.phone}</p>}
      </div>
      {isOwner && (
        <Link href={`/profile/${id}/edit`} className="btn btn-secondary">
          Edit CV
        </Link>
      )}
    </section>

    <div className="grid gap-6 lg:grid-cols-3">
      <div className="space-y-6 lg:col-span-2">
        <section className="card space-y-4">
          <h2>Jobs</h2>
          {cv.experiences.map((e) => (
            <JobView
              key={e.id}
              job={{
                title: e.jobTitle.name,
                company: e.company.name,
                countryCode: e.countryCode,
                city: e.city,
                type: labelFor(EMPLOYMENT_TYPES, e.employmentType),
                startDate: formatMonth(e.startDate),
                endDate: e.endDate ? formatMonth(e.endDate) : null,
                skills: e.skills.map((s) => s.skill.name),
                details: e.details,
              }}
            />
          ))}
        </section>

        <section className="card space-y-4">
          <h2>Education</h2>
          {cv.education.map((e) => (
            <EducationView
              key={e.id}
              education={{
                level: labelFor(EDUCATION_LEVELS, e.level),
                field: e.field.name,
                institution: e.institution.name,
                startYear: e.startYear,
                endYear: e.endYear,
                details: e.details,
              }}
            />
          ))}
        </section>
      </div>

      <div className="space-y-6">
        <section className="card space-y-3">
          <h2>Skills</h2>
          <div className="flex flex-wrap gap-2">
            {cv.skills.map((s) => (
              <span key={s.id} className="rounded-full bg-gray-100 px-3 py-1 text-sm text-gray-700">
                {s.skill.name}
              </span>
            ))}
          </div>
        </section>

        <section className="card space-y-3">
          <h2>Certifications</h2>
          <ul className="space-y-2">
            {cv.certifications.map((c) => (
              <li key={c.id}>
                <p className="font-medium">{c.certification.name}</p>
                <p className="text-sm text-gray-600">
                  {c.certification.issuer}
                  {c.issuedYear && ` · ${c.issuedYear}`}
                  {c.expiresYear && ` · expires ${c.expiresYear}`}
                </p>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  </main>
);
}