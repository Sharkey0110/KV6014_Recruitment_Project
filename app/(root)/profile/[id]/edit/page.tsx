import { auth, currentUser } from "@clerk/nextjs/server";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { toOptions } from "@/lib/cvOptions";
import type { CvInput } from "@/lib/cvSchema";
import CvForm from "@/components/shared/CvForm";

const dateOnly = (d: Date) => d.toISOString().slice(0, 10); // "2024-03-15"

export default async function EditCvPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { userId } = await auth();
  if (!userId || userId !== id) notFound();

  const user = await currentUser();

  const [cv, skills, jobTitles, companies, institutions, fields, certifications] =
    await Promise.all([
      prisma.cv.findUnique({
        where: { clerkId: userId },
        include: {
          skills: true,
          experiences: { include: { skills: true }, orderBy: { startDate: "desc" } },
          education: { orderBy: { startYear: "desc" } },
          certifications: true,
        },
      }),
      prisma.skill.findMany({ orderBy: { name: "asc" } }),
      prisma.jobTitle.findMany({ orderBy: { name: "asc" } }),
      prisma.company.findMany({ orderBy: { name: "asc" } }),
      prisma.institution.findMany({ orderBy: { name: "asc" } }),
      prisma.fieldOfStudy.findMany({ orderBy: { name: "asc" } }),
      prisma.certification.findMany({ orderBy: { name: "asc" } }),
    ]);


  const initial: CvInput = {
    fullName: cv?.fullName || user?.fullName || "",
    email: cv?.email || user?.primaryEmailAddress?.emailAddress || "",
    phone: cv?.phone || user?.primaryPhoneNumber?.phoneNumber || "",
    skills: (cv?.skills ?? []).map((s) => ({skillId: s.skillId,})),
    experiences: (cv?.experiences ?? []).map((e) => ({
      jobTitleId: e.jobTitleId,
      companyId: e.companyId,
      employmentType: e.employmentType,
      countryCode: e.countryCode ?? "",
      city: e.city ?? "",
      startDate: dateOnly(e.startDate),
      endDate: e.endDate ? dateOnly(e.endDate) : "",
      details: e.details ?? "",
      skills: e.skills.map((s) => ({ skillId: s.skillId })),
    })),
    education: (cv?.education ?? []).map((e) => ({
      institutionId: e.institutionId,
      fieldId: e.fieldId,
      level: e.level,
      startYear: e.startYear ? String(e.startYear) : "",
      endYear: e.endYear ? String(e.endYear) : "",
      details: e.details ?? "",
    })),
    certifications: (cv?.certifications ?? []).map((c) => ({
      certificationId: c.certificationId,
      issuedYear: c.issuedYear ? String(c.issuedYear) : "",
      expiresYear: c.expiresYear ? String(c.expiresYear) : "",
    })),
  };

  return (
    <CvForm
      userId={userId}
      initial={initial}
      options={{
        skills: toOptions(skills),
        jobTitles: toOptions(jobTitles),
        companies: toOptions(companies),
        institutions: toOptions(institutions),
        fields: toOptions(fields),
        certifications: certifications.map((c) => ({
          value: c.id,
          label: `${c.name} (${c.issuer})`,
        })),
      }}
    />
  );
}