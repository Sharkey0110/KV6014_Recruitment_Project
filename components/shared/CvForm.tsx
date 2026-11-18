"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, useFieldArray, Controller, FormProvider } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Field, FieldLabel } from "@/components/ui/field";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { cvSchema, type CvInput } from "@/lib/cvSchema";
import { labelFor, type CvOptions } from "@/lib/cvOptions";
import { SelectField, TextField } from "./CvFields";
import { JobEdit } from "@/components/shared/JobSection";
import { EducationEdit } from "@/components/shared/EducationSection";
import { saveCv } from "@/lib/cvActions";

// What a new, empty row looks like when you click "Add ..."
const EMPTY_JOB: CvInput["experiences"][number] = {
  jobTitleId: "", companyId: "", employmentType: "FULL_TIME",
  startDate: "", endDate: "", details: "", skills: [],
};
const EMPTY_EDUCATION: CvInput["education"][number] = {
  institutionId: "", fieldId: "", level: "BACHELORS",
  startYear: "", endYear: "", details: "",
};
const EMPTY_CERT: CvInput["certifications"][number] = {
  certificationId: "", issuedYear: "", expiresYear: "",
};

export default function CvForm({
  userId, fullName, email, initial, options,
}: {
  userId: string;
  fullName: string;
  email: string;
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
      router.refresh();
    } catch (err) {
      console.log(err);
      setError("Could not save. Please try again.");
    }
  }

  return (
    <FormProvider {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="mx-auto max-w-2xl space-y-8 p-6">

        {/* ---------- Basic info ---------- */}
        <section className="space-y-2">
          <h2 className="text-xl font-semibold">Basic info</h2>
          <p>{fullName}</p>
          <p>{email}</p>
          <Controller
            control={form.control}
            name="isPublic"
            render={({ field }) => (
              <Field orientation="horizontal">
                <Checkbox
                  id={field.name}
                  checked={field.value}
                  onCheckedChange={field.onChange}
                />
                <FieldLabel htmlFor={field.name}>Make my CV public</FieldLabel>
              </Field>
            )}
          />
        </section>

        {/* ---------- Jobs ---------- */}
        <section className="space-y-4">
          <h2 className="text-xl font-semibold">Jobs</h2>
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

        {/* ---------- Education ---------- */}
        <section className="space-y-4">
          <h2 className="text-xl font-semibold">Education</h2>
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

        {/* ---------- Skills ---------- */}
        <section className="space-y-4">
          <h2 className="text-xl font-semibold">Skills</h2>

          <ul className="space-y-2">
            {skills.fields.map((item, index) => (
              <li key={item.id} className="flex items-center justify-between rounded border p-2">
                <span>{labelFor(options.skills, item.skillId)}</span>
                <Button type="button" variant="outline" onClick={() => skills.remove(index)}>
                  Remove
                </Button>
              </li>
            ))}
          </ul>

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
        </section>

        {/* ---------- Certifications ---------- */}
        <section className="space-y-4">
          <h2 className="text-xl font-semibold">Certifications</h2>
          {certifications.fields.map((item, index) => (
            <div key={item.id} className="space-y-4 rounded border p-4">
              <SelectField name={`certifications.${index}.certificationId`} label="Certification" options={options.certifications} />
              <TextField name={`certifications.${index}.issuedYear`} label="Year issued" placeholder="2023" />
              <TextField name={`certifications.${index}.expiresYear`} label="Year expires (optional)" placeholder="2026" />
              <Button type="button" variant="outline" onClick={() => certifications.remove(index)}>
                Remove certification
              </Button>
            </div>
          ))}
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
    </FormProvider>
  );
}