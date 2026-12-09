import { z } from "zod";

const required = z.string().min(1, "Required");
const year = z.string().regex(/^(\d{4})?$/, "Use a 4 digit year, or leave empty");

export const cvSchema = z.object({

  fullName: required,
  email: z.email("Enter a valid email"),
  phone: z.string(),

  skills: z.array(
    z.object({
      skillId: required,
    })
  ),

  experiences: z.array(
    z.object({
      jobTitleId: required,
      companyId: required,
      employmentType: z.enum([
        "FULL_TIME", "PART_TIME", "CONTRACT", "FREELANCE", "INTERNSHIP", "APPRENTICESHIP",
      ]),
      countryCode: z.string(),
      city: z.string(),
      startDate: required,
      endDate: z.string(), // empty = current job
      details: z.string(),
      skills: z.array(z.object({ skillId: required })),
    })
  ),

  education: z.array(
    z.object({
      institutionId: required,
      fieldId: required,
      level: z.enum([
        "SECONDARY", "VOCATIONAL", "ASSOCIATE", "BACHELORS", "MASTERS", "DOCTORATE", "OTHER",
      ]),
      startYear: year,
      endYear: year, // empty = still studying
      details: z.string(),
    })
  ),

  certifications: z.array(
    z.object({
      certificationId: required,
      issuedYear: year,
      expiresYear: year,
    })
  ),
});

export type CvInput = z.infer<typeof cvSchema>;