"use client";

import { useFieldArray, useFormContext } from "react-hook-form";
import { Button } from "@/components/ui/button";
import type { CvInput } from "@/lib/cvSchema";
import { EMPLOYMENT_TYPES, type CvOptions } from "@/lib/cvOptions";
import { SelectField, TextField, TextAreaField } from "./CvFields";


//EDIT
export function JobEdit({
  index, options, onRemove,
}: {
  index: number;
  options: CvOptions;
  onRemove: () => void;
}) {
  const { control } = useFormContext<CvInput>();
  const skills = useFieldArray({ control, name: `experiences.${index}.skills` });

  return (
    <div className="space-y-4 rounded border p-4">
      <SelectField name={`experiences.${index}.jobTitleId`} label="Job title" options={options.jobTitles} />
      <SelectField name={`experiences.${index}.companyId`} label="Company" options={options.companies} />
      <SelectField name={`experiences.${index}.employmentType`} label="Employment type" options={EMPLOYMENT_TYPES} />
      <TextField name={`experiences.${index}.startDate`} label="Start date" type="date" />
      <TextField name={`experiences.${index}.endDate`} label="End date (leave empty if current)" type="date" />

      <div className="space-y-2">
        <p className="text-sm font-medium">Skills used in this job</p>
        {skills.fields.map((item, i) => (
          <div key={item.id} className="flex items-end gap-2">
            <SelectField name={`experiences.${index}.skills.${i}.skillId`} label="Skill" options={options.skills} />
            <Button type="button" variant="outline" onClick={() => skills.remove(i)}>
              Remove
            </Button>
          </div>
        ))}
        <Button type="button" variant="outline" onClick={() => skills.append({ skillId: "" })}>
          Add skill
        </Button>
      </div>

      <TextAreaField name={`experiences.${index}.details`} label="Details" />

      <Button type="button" variant="outline" onClick={onRemove}>
        Remove job
      </Button>
    </div>
  );
}


//VIEW
export function JobView({ job }: {
  job: {
    title: string;
    company: string;
    type: string;
    startDate: string;
    endDate: string | null; // null = current
    skills: string[];
    details: string | null;
  };
}) {
  return (
    <div className="rounded border p-4">
      <h3 className="font-semibold">{job.title} at {job.company}</h3>
      <p>{job.type} · {job.startDate} to {job.endDate ?? "Present"}</p>
      {job.skills.length > 0 && <p>Skills: {job.skills.join(", ")}</p>}
      {job.details && <p>{job.details}</p>}
    </div>
  );
}