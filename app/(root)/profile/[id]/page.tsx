import Link from "next/link";
import { auth } from "@clerk/nextjs/server";
import { notFound, redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { EMPLOYMENT_TYPES, EDUCATION_LEVELS, labelFor } from "@/lib/cvOptions";
import { JobView } from "@/components/shared/JobSection";
import { EducationView } from "@/components/shared/EducationSection";

const formatMonth = (d: Date) =>
  d.toLocaleDateString("en-GB", { month: "short", year: "numeric" });

export default async function ViewCvPage({ params }: { params: Promise<{ id: string }> }) {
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
    if (isOwner) redirect(`/profile/${id}/edit`); // no CV yet, send the owner to create one
    notFound();                                   // someone else's page with no CV
  }

  if (!cv.isPublic && !isOwner) notFound();       // private CVs are owner-only

  return (
    <div className="mx-auto max-w-2xl space-y-8 p-6">
      {isOwner && (
        <div>
          <Link href={`/profile/${id}/edit`} className="underline">Edit CV</Link>
          {!cv.isPublic && <p>Only you can see this CV (it's private).</p>}
        </div>
      )}

      <section className="space-y-4">
        <h2 className="text-xl font-semibold">Jobs</h2>
        {cv.experiences.map((e) => (
          <JobView
            key={e.id}
            job={{
              title: e.jobTitle.name,
              company: e.company.name,
              type: labelFor(EMPLOYMENT_TYPES, e.employmentType),
              startDate: formatMonth(e.startDate),
              endDate: e.endDate ? formatMonth(e.endDate) : null,
              skills: e.skills.map((s) => s.skill.name),
              details: e.details,
            }}
          />
        ))}
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold">Education</h2>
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

      <section className="space-y-2">
        <h2 className="text-xl font-semibold">Skills</h2>
        <ul>
          {cv.skills.map((s) => (
            <li key={s.id}>{s.skill.name}</li>
          ))}
        </ul>
      </section>

      <section className="space-y-2">
        <h2 className="text-xl font-semibold">Certifications</h2>
        <ul>
          {cv.certifications.map((c) => (
            <li key={c.id}>
              {c.certification.name} ({c.certification.issuer})
              {c.issuedYear && `, ${c.issuedYear}`}
              {c.expiresYear && `, expires ${c.expiresYear}`}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}