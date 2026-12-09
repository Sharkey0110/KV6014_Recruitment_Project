import dotenv from "dotenv";
dotenv.config({ path: ".env.local" });

import { PrismaClient } from "../generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }),
});

async function main(){
  

const skillsByCategory = {
  "Programming": [
    "Python", "Java", "C", "C++", "C#", "JavaScript",
    "TypeScript", "PHP", "Go", "Rust"
  ],
  "Web Development": [
    "HTML", "CSS", "React", "Next.js", "Node.js",
    "Angular", "Vue.js", "Tailwind CSS"
  ],
  "Databases": [
    "SQL", "PostgreSQL", "MySQL", "MongoDB", "Redis"
  ],
  "Cloud & DevOps": [
    "AWS", "Microsoft Azure", "Docker", "Kubernetes",
    "Git", "GitHub", "CI/CD"
  ],
  "Data & AI": [
    "Pandas", "NumPy", "TensorFlow", "PyTorch",
    "Machine Learning", "Power BI", "Tableau"
  ],
  "Design": [
    "Figma", "Adobe Photoshop", "Adobe Illustrator",
    "UI/UX Design", "Graphic Design"
  ],
  "Business & Finance": [
    "Accounting", "Finance", "Financial Analysis",
    "Budgeting", "Microsoft Excel"
  ],
  "Communication & Management": [
    "Communication", "Teamwork", "Leadership",
    "Problem Solving", "Project Management"
  ],
  "Other": [
    "Gardening", "Tutoring", "Game Design"
  ]
};

await prisma.skill.createMany({
  skipDuplicates: true,
  data: Object.entries(skillsByCategory).flatMap(
    ([category, names]) =>
      names.map((name) => ({ name, category }))
  ),
});

for (const [category, names] of Object.entries(skillsByCategory)) {
  await prisma.skill.updateMany({
    where: { name: { in: names } },
    data: { category },
  });
}


  await prisma.jobTitle.createMany({
    skipDuplicates: true,
    data: ["Software Developer", "Barista", "Junior Mechanic", "IT Support"].map((name) => ({ name }))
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