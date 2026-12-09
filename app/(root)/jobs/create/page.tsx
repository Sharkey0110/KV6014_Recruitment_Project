import CreateJobForm from "@/components/shared/CreateJobForm";
 
export default function CreateJobPage() {
  return (
<main className="mx-auto max-w-3xl px-6 py-10">
<h1 className="text-3xl font-bold">Create a Job</h1>
 
      <p className="mt-2 text-gray-600">
        Add a new job opportunity for candidates.
</p>
 
      <CreateJobForm />
</main>
  );
}