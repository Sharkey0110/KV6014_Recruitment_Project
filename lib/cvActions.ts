"use server";

import { auth } from "@clerk/nextjs/server";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { cvSchema, type CvInput } from "@/lib/cvSchema";

const toNumber = (v: string) => (v === "" ? null : Number(v));

export async function saveCv(input: CvInput) {
  const { userId } = await auth();
  if (!userId) throw new Error("Not signed in");

  const data = cvSchema.parse(input);

  await prisma.$transaction(
    async (tx) => {
      const cv = await tx.cv.upsert({
        where: { clerkId: userId },
        update: { fullName: data.fullName, email: data.email, phone: data.phone },
        create: { clerkId: userId, fullName: data.fullName, email: data.email, phone: data.phone },
      });

      await tx.cvSkill.deleteMany({ where: { cvId: cv.id } });
      await tx.experience.deleteMany({ where: { cvId: cv.id } });
      await tx.education.deleteMany({ where: { cvId: cv.id } });
      await tx.cvCertification.deleteMany({ where: { cvId: cv.id } });



      await tx.cvSkill.createMany({
        data: data.skills.map((s) => ({
          cvId: cv.id,
          skillId: s.skillId,
        })),
        skipDuplicates: true,
      });

      for (const e of data.experiences) {
        await tx.experience.create({
          data: {
            cvId: cv.id,
            jobTitleId: e.jobTitleId,
            companyId: e.companyId,
            employmentType: e.employmentType,
            countryCode: e.countryCode || null,
            city: e.city || null,
            startDate: new Date(e.startDate),
            endDate: e.endDate ? new Date(e.endDate) : null,
            details: e.details || null,
            skills: {
              createMany: {
                data: e.skills.map((s) => ({ skillId: s.skillId })),
                skipDuplicates: true,
              },
            },
          },
        });
      }



      await tx.education.createMany({
        data: data.education.map((e) => ({
          cvId: cv.id,
          institutionId: e.institutionId,
          fieldId: e.fieldId,
          level: e.level,
          startYear: toNumber(e.startYear),
          endYear: toNumber(e.endYear),
          details: e.details || null,
        })),
      });



      await tx.cvCertification.createMany({
        data: data.certifications.map((c) => ({
          cvId: cv.id,
          certificationId: c.certificationId,
          issuedYear: toNumber(c.issuedYear),
          expiresYear: toNumber(c.expiresYear),
        })),
        skipDuplicates: true,
      });
    },
    { timeout: 20000 } 
  );


  revalidatePath(`/profile/${userId}`);
}