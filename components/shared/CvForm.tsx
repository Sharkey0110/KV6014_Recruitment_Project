"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, useFieldArray, FormProvider } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { cvSchema, type CvInput } from "@/lib/cvSchema";
import { labelFor, type CvOptions } from "@/lib/cvOptions";
import { SelectField, TextField } from "@/components/shared/CvFields";
import { JobEdit } from "@/components/shared/JobSection";
import { EducationEdit } from "@/components/shared/EducationSection";
import { saveCv } from "@/lib/cvActions";

const EMPTY_JOB: CvInput["experiences"][number] = {
  jobTitleId: "", companyId: "", employmentType: "FULL_TIME", countryCode: "", city: "",startDate: "", endDate: "",details: "", 
  skills: [],
};
const EMPTY_EDUCATION: CvInput["education"][number] = {
  institutionId: "", fieldId: "", level: "BACHELORS",
  startYear: "", endYear: "", details: "",
};
const EMPTY_CERT: CvInput["certifications"][number] = {
  certificationId: "", issuedYear: "", expiresYear: "",
};

export default function CvForm({
  userId, initial, options,
}: {
  userId: string;
  initial: CvInput;
  options: CvOptions;
}) {
  const router = useRouter();
  const [error, setError] = useState("");

  const form = useForm<CvInput>({
    resolver: zodResolver(cvSchema),
    defaultValues: initial,
  });

  const skills = useFieldArray({ control: form.control, name: "skills" });
  const experiences = useFieldArray({ control: form.control, name: "experiences" });
  const education = useFieldArray({ control: form.control, name: "education" });
  const certifications = useFieldArray({ control: form.control, name: "certifications" });

  // Skills already picked, so the dropdown can hide them
  const chosenSkillIds = form.watch("skills").map((s) => s.skillId);

  async function onSubmit(values: CvInput) {
    setError("");
    try {
      await saveCv(values);
      router.push(`/profile/${userId}`);
    } catch (err) {
      console.log(err);
      setError("Could not save. Please try again.");
    }
  }

  return (
    <FormProvider {...form}>
      <main className="max-w-6xl">
        <h1>Edit CV</h1>

        <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-6">

          {/*Info */}
          <section className="card space-y-4">
            <h2>Basic info</h2>
            <div className="grid gap-4 sm:grid-cols-3">
              <TextField name="fullName" label="Full name"/>
              <TextField name="email" label="Email" type="email"/>
              <TextField name="phone" label="Phone number" type="tel"/>
            </div>
          </section>


          {/*job */}
          <div className="grid gap-6 xl:grid-cols-2">
            <section className="card space-y-4">
              <h2>Jobs</h2>
              {experiences.fields.map((item, index) => (
                <JobEdit
                  key={item.id}
                  index={index}
                  options={options}
                  onRemove={() => experiences.remove(index)}
                />
              ))}
              <Button type="button" variant="outline" onClick={() => experiences.append(EMPTY_JOB)}>
                Add job
              </Button>
            </section>


            {/*Education */}
            <section className="card space-y-4">
              <h2>Education</h2>
              {education.fields.map((item, index) => (
                <EducationEdit
                  key={item.id}
                  index={index}
                  options={options}
                  onRemove={() => education.remove(index)}
                />
              ))}
              <Button type="button" variant="outline" onClick={() => education.append(EMPTY_EDUCATION)}>
                Add education
              </Button>
            </section>
          </div>


          {/*skills */}
          <section className="card space-y-4">
            <h2>Skills</h2>

            <ul className="flex flex-wrap gap-2">
              {skills.fields.map((item, index) => (
                <li
                  key={item.id}
                  className="flex items-center gap-2 rounded-full bg-gray-100 py-1 pl-3 pr-1 text-sm"
                >
                  <span>{labelFor(options.skills, item.skillId)}</span>
                  <Button type="button" variant="ghost" size="sm" onClick={() => skills.remove(index)}>
                    Remove
                  </Button>
                </li>
              ))}
            </ul>

            <div className="max-w-sm">
              <Select
                value=""
                onValueChange={(id) => {
                  if (id) skills.append({ skillId: id });
                }}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Add a skill..." />
                </SelectTrigger>
                <SelectContent>
                  {options.skills
                    .filter((o) => !chosenSkillIds.includes(o.value))
                    .map((o) => (
                      <SelectItem key={o.value} value={o.value}>
                        {o.label}
                      </SelectItem>
                    ))}
                </SelectContent>
              </Select>
            </div>
          </section>

          {/*Info */}
          <section className="card space-y-4">
            <h2>Certifications</h2>
            <div className="grid gap-4 lg:grid-cols-2">
              {certifications.fields.map((item, index) => (
                <div key={item.id} className="space-y-4 rounded-lg border border-gray-200 bg-gray-50 p-4">
                  <SelectField name={`certifications.${index}.certificationId`} label="Certification" options={options.certifications} />
                  <div className="grid gap-4 sm:grid-cols-2">
                    <TextField name={`certifications.${index}.issuedYear`} label="Year issued" placeholder="2023" />
                    <TextField name={`certifications.${index}.expiresYear`} label="Year expires (optional)" placeholder="2026" />
                  </div>
                  <Button type="button" variant="outline" onClick={() => certifications.remove(index)}>
                    Remove certification
                  </Button>
                </div>
              ))}
            </div>
            <Button type="button" variant="outline" onClick={() => certifications.append(EMPTY_CERT)}>
              Add certification
            </Button>
          </section>

          {error && <p className="text-red-500">{error}</p>}

          <div className="flex gap-4">
            <Button type="button" variant="outline" onClick={() => router.push(`/profile/${userId}`)}>
              Cancel
            </Button>
            <Button type="submit" disabled={form.formState.isSubmitting}>
              {form.formState.isSubmitting ? "Saving..." : "Save CV"}
            </Button>
          </div>
        </form>
      </main>
    </FormProvider>
  );
}