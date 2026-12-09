"use client";

import { Country } from "country-state-city";
import { useFieldArray, useFormContext } from "react-hook-form";
import { Button } from "@/components/ui/button";
import type { CvInput } from "@/lib/cvSchema";
import { EMPLOYMENT_TYPES, type CvOptions } from "@/lib/cvOptions";
import { SelectField, TextField, TextAreaField } from "./CvFields";
import SkillSelector from "./SkillSelector";
import LocationSelector from "./LocationSelector";

//EDIT
export function JobEdit({
  index, options, onRemove,
}: {
  index: number;
  options: CvOptions;
  onRemove: () => void;
}) {
  const { control, watch, setValue } = useFormContext<CvInput>();
  const skills = useFieldArray({ control, name: `experiences.${index}.skills` });
  const countryCode = watch(`experiences.${index}.countryCode`);
  const city = watch(`experiences.${index}.city`);

  return (
    <div className="space-y-4 rounded-lg border border-gray-200 bg-gray-50 p-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <SelectField name={`experiences.${index}.jobTitleId`} label="Job title" options={options.jobTitles} />
        <SelectField name={`experiences.${index}.companyId`} label="Company" options={options.companies} />
        <SelectField name={`experiences.${index}.employmentType`} label="Employment type" options={EMPLOYMENT_TYPES} />
        <div />
        <TextField name={`experiences.${index}.startDate`} label="Start date" type="date" />
        <TextField name={`experiences.${index}.endDate`} label="End date (empty if current)" type="date" />
      </div>

    <LocationSelector
  country={countryCode}
  city={city}
  onCountryChange={(code) => {
    setValue(`experiences.${index}.countryCode`, code);
    setValue(`experiences.${index}.city`, "");
  }}
  onCityChange={(value) => {
    setValue(`experiences.${index}.city`, value);
  }}
/>

      <div className="space-y-2">
  <p className="text-sm font-medium">Skills used in this job</p>

  <SkillSelector
    options={options.skills}
    selectedIds={skills.fields.map((field) => field.skillId)}
    onChange={(ids) => {
      skills.replace(ids.map((skillId) => ({ skillId })));
    }}
  />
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
    countryCode: string | null;
    city: string | null;
    type: string;
    startDate: string;
    endDate: string | null; // null = current
    skills: string[];
    details: string | null;
  };
}) {
  const countryName = job.countryCode
  ? Country.getCountryByCode(job.countryCode)?.name
  : null;
  return (
    <article className="rounded-lg border border-gray-200 p-4">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h3 className="text-lg font-bold">{job.title}</h3>
          <p className="font-medium text-gray-700">{job.company}</p>
          {(job.city || countryName) && (
  <p className="text-sm text-gray-500">
    {[job.city, countryName].filter(Boolean).join(", ")}
  </p>
)}
        </div>
        <span className="w-fit rounded-full bg-gray-100 px-3 py-1 text-sm text-gray-700">
          {job.type}
        </span>
      </div>
      <p className="mt-2 text-sm text-gray-600">
        {job.startDate} to {job.endDate ?? "Present"}
      </p>
      {job.skills.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-2">
          {job.skills.map((s) => (
            <span key={s} className="rounded-full bg-gray-100 px-3 py-1 text-sm text-gray-700">{s}</span>
          ))}
        </div>
      )}
      {job.details && <p className="mt-3 leading-6">{job.details}</p>}
    </article>
  );
}