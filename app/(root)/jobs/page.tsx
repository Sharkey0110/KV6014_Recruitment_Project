import JobCard from "@/components/shared/JobCard";
import { prisma } from "@/lib/prisma";

export default async function JobsPage() {
  const jobs = await prisma.job.findMany({
    orderBy: {
      createdAt: "desc",
    },
  });
  return (
    <main className="mx-auto max-w-4xl px-6 py-10">
      <h1 className="text-3xl font-bold">Jobs</h1>

      <p className="mt-2 text-gray-600">
        Find your next opportunity.
      </p>

      <div className="mt-8 space-y-5">
        {jobs.map((job) => (
          <JobCard
            key={job.id}
            title={job.title}
            company={job.company}
            location={job.location}
            salary={job.salary}
            jobType={job.jobType}
            description={job.description}
          />
        ))}
      </div>
    </main>
  );  
}