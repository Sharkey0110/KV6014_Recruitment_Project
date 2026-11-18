"use client";

import { Button } from "@/components/ui/button";
import { EDUCATION_LEVELS, type CvOptions } from "@/lib/cvOptions";
import { SelectField, TextField, TextAreaField } from "./CvFields";

type education = {
  level: string;
  field: string;
  institution: string;
  startYear: number | null;
  endYear: number | null;
  details: string | null;
}

//EDIT
export function EducationEdit({index, options, onRemove,}: {
  index: number;
  options: CvOptions;
  onRemove: () => void;
}) {
  return (
    <div className="space-y-4 rounded border p-4">
      <SelectField name={`education.${index}.institutionId`} label="Institution" options={options.institutions} />
      <SelectField name={`education.${index}.fieldId`} label="Field of study" options={options.fields} />
      <SelectField name={`education.${index}.level`} label="Level" options={EDUCATION_LEVELS} />
      <TextField name={`education.${index}.startYear`} label="Start year" placeholder="2019" />
      <TextField name={`education.${index}.endYear`} label="End year (leave empty if in progress)" placeholder="2022" />
      <TextAreaField name={`education.${index}.details`} label="Details" />

      <Button type="button" variant="outline" onClick={onRemove}>
        Remove education
      </Button>
    </div>
  );
}


//VIEW
export function EducationView({education} : {education: education}) {
  return (
    <div className="rounded border p-4">
      <h3 className="font-semibold">{education.level}, {education.field}</h3>
      <p>
        {education.institution} · {education.startYear ?? "?"} to {education.endYear ?? "Present"}
      </p>
      {education.details && <p>{education.details}</p>}
    </div>
  );
}