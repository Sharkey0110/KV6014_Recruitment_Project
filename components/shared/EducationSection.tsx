"use client";

import { Button } from "@/components/ui/button";
import { EDUCATION_LEVELS, type CvOptions } from "@/lib/cvOptions";
import { SelectField, TextField, TextAreaField } from "./CvFields";

type EducationData = {
  level: string;
  field: string;
  institution: string;
  startYear: number | null;
  endYear: number | null;
  details: string | null;
};

//EDIT
export function EducationEdit({ index, options, onRemove }: {
  index: number;
  options: CvOptions;
  onRemove: () => void;
}) {
  return (
    <div className="space-y-4 rounded-lg border border-gray-200 bg-gray-50 p-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <SelectField name={`education.${index}.institutionId`} label="Institution" options={options.institutions}/>
        <SelectField name={`education.${index}.fieldId`} label="Field of study" options={options.fields}/>
        <SelectField name={`education.${index}.level`} label="Level" options={EDUCATION_LEVELS}/>
        <div />
        <TextField name={`education.${index}.startYear`} label="Start year" placeholder="2019"/>
        <TextField name={`education.${index}.endYear`} label="End year (empty if in progress)" placeholder="2022"/>
      </div>
      <TextAreaField name={`education.${index}.details`} label="Details"/>

      <Button type="button" variant="outline" onClick={onRemove}>
        Remove education
      </Button>
    </div>
  );
}

//VIEW
export function EducationView({ education }: { education: EducationData }) {
  return (
    <article className="rounded-lg border border-gray-200 p-4">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h3 className="text-lg font-bold">{education.field}</h3>
          <p className="font-medium text-gray-700">{education.institution}</p>
        </div>
        <span className="w-fit rounded-full bg-gray-100 px-3 py-1 text-sm text-gray-700">
          {education.level}
        </span>
      </div>
      <p className="mt-2 text-sm text-gray-600">
        {education.startYear ?? "?"} to {education.endYear ?? "Present"}
      </p>
      {education.details && <p className="mt-3 leading-6">{education.details}</p>}
    </article>
  );
}