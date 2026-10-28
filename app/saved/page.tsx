import { auth } from "@clerk/nextjs/server"

import JobCard from "../components/JobCard";

export default function SavedPage() {
  return (
    <main className="mx-auto max-w-4xl px-6 py-10">
      <h1 className="text-3xl font-bold">Saved Jobs</h1>

      <p className="mt-2 text-gray-600">
        Keep track of job opportunities you're interested in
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
      </div>
    </main>
  );
}