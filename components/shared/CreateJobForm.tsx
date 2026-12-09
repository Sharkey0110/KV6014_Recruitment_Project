"use client";
 
import { useState } from "react";
import { createJob } from "@/app/(root)/jobs/create/actions";
import { useRouter } from "next/navigation";
 
export default function CreateJobForm() {
  const [formData, setFormData] = useState({
    title: "",
    company: "",
    location: "",
    salary: "",
    jobType: "Full-time",
    description: "",
  });

  const router = useRouter();
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
 
  function handleChange(
    event: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
>
  ) {
    const { name, value } = event.target;
 
    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {

  event.preventDefault();
 
  setIsSubmitting(true);

  setMessage("");
 
  const result = await createJob(formData);
 
  setIsSubmitting(false);
 
  if (result.error) {

    setMessage(result.error);

    return;

  }
 
  setMessage("Job created successfully!");
 
  router.push("/jobs");

  router.refresh();

}
 
 
  return (
<form onSubmit={handleSubmit} className="mt-8 space-y-5">
<div>
<label className="mb-2 block font-medium">Job Title</label>
<input
          name="title"
          value={formData.title}
          onChange={handleChange}
          placeholder="e.g. Junior Software Developer"
          required
          className="w-full rounded-lg border p-3"
        />
</div>
 
      <div>
<label className="mb-2 block font-medium">Company</label>
<input
          name="company"
          value={formData.company}
          onChange={handleChange}
          placeholder="Company name"
          required
          className="w-full rounded-lg border p-3"
        />
</div>
 
      <div>
<label className="mb-2 block font-medium">Location</label>
<input
          name="location"
          value={formData.location}
          onChange={handleChange}
          placeholder="e.g. Newcastle upon Tyne"
          required
          className="w-full rounded-lg border p-3"
        />
</div>
 
      <div>
<label className="mb-2 block font-medium">Salary</label>
<input
          name="salary"
          value={formData.salary}
          onChange={handleChange}
          placeholder="e.g. £25,000 - £30,000"
          required
          className="w-full rounded-lg border p-3"
        />
</div>
 
      <div>
<label className="mb-2 block font-medium">Employment Type</label>
<select
          name="jobType"
          value={formData.jobType}
          onChange={handleChange}
          className="w-full rounded-lg border p-3"
>
<option>Full-time</option>
<option>Part-time</option>
<option>Contract</option>
<option>Freelance</option>
<option>Internship</option>
<option>Apprenticeship</option>
</select>
</div>
 
      <div>
<label className="mb-2 block font-medium">Job Description</label>
<textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Describe the responsibilities and requirements..."
          required
          rows={6}
          className="w-full rounded-lg border p-3"
        />
</div>

{message && (
<p className="text-sm text-red-600">{message}</p>

)}
 
 
      <button

  type="submit"

  disabled={isSubmitting}

  className="w-full rounded-lg bg-black p-3 font-medium text-white disabled:opacity-50"
>

  {isSubmitting ? "Creating..." : "Create Job"}

</button>
 
</form>
  );
}