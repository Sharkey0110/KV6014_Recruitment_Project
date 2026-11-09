import JobCard from "@/components/shared/JobCard";

export default function JobsPage() {
  return (
    <main className="mx-auto max-w-4xl px-6 py-10">
      <h1 className="text-3xl font-bold">Jobs</h1>

      <p className="mt-2 text-gray-600">
        Find your next opportunity.
      </p>

      <div className="mt-8 space-y-5">
        <JobCard
          title="Junior Software Developer"
          company="Amazon"
          location="Newcastle upon Tyne"
          salary="£25,000 - £30,000"
          jobType="Full-time"
          description="Assist with developing, testing and maintaining software applications"
        />

        <JobCard
          title="Web Developer"
          company="Google"
          location="Durham"
          salary="£28,000 - £35,000"
          jobType="Full-time"
          description="Help build and maintain web applications, focusing on responsive interfaces and a good user experience"
        />

        <JobCard
          title="IT Support Assistant"
          company="Greggs"
          location="Sunderland"
          salary="£23,000 - £27,000"
          jobType="Part-time"
          description="Help staff troubleshoot technical issues and support the operation of IT systems"
        />
      </div>
    </main>
  );
}