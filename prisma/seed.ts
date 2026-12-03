import { PrismaClient } from "../generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { jobData } from "./jobData";
import dotenv from "dotenv";

dotenv.config({ path: ".env.local" });

const prisma = new PrismaClient({
  adapter: new PrismaPg({
    connectionString: process.env.DATABASE_URL,
  }),
});

async function main() {
  await prisma.job.createMany({
    data: jobData,
  });

  console.log("Job listings successfully added!");
}

main()
  .catch((error) => {
    console.error("Error seeding jobs:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });