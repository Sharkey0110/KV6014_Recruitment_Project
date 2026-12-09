import dotenv from "dotenv";
dotenv.config({ path: ".env.local" });

import { PrismaClient } from "../generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }),
});

async function main(){
  await prisma.skill.createMany({
    skipDuplicates: true,
    data: ["TypeScript", "Accounting", "Gardening", "Tutoring", "Game Design", "finnance"].map((name) => ({ name }))
  });

  await prisma.jobTitle.createMany({
    skipDuplicates: true,
    data: ["Software Developer", "Barrista", "Junior Mechanic", "IT Support"].map((name) => ({ name }))
  });

  await prisma.company.createMany({
    skipDuplicates: true,
    data: ["Self-employed", "Northlink Digital", "NHS", "TSB", "KFC", "Photomatronics"].map((name) => ({ name }))
  });

  await prisma.institution.createMany({
    skipDuplicates: true,
    data: ["Northumbria University", "Newcastle University", "University of Manchester", "Teeside University"].map((name) => ({ name }))
  });

  await prisma.fieldOfStudy.createMany({
    skipDuplicates: true,
    data: ["Computer Science", "Chemistry", "Eletrical Enginnering", "Law"].map((name) => ({ name}))
  });

  await prisma.certification.createMany({
    skipDuplicates: true,
    data: [
      { name: "AWS Certified Cloud Practitioner", issuer: "Amazon Web Services" },
      { name: "Azure Fundamentals", issuer: "Microsoft" },
      { name: "Azure Administrator Associate", issuer: "Microsoft" },
      { name: "Google IT Support Professional Certificate", issuer: "Google" },
      { name: "CompTIA A+", issuer: "CompTIA" },
      { name: "Cisco Certified Network Associate", issuer: "Cisco" },
      { name: "Project Management Professional", issuer: "PMI" },
      { name: "Google Associate Cloud Engineer", issuer: "Google Cloud" },
    ],
  });
}


main().finally(() => prisma.$disconnect())