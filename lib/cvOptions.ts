export type Option = {
  value: string;
  label: string;
  category?: string | null;
};

export type CvOptions = {
  skills: Option[];
  jobTitles: Option[];
  companies: Option[];
  institutions: Option[];
  fields: Option[];
  certifications: Option[];
};

export const EMPLOYMENT_TYPES: Option[] = [
  { value: "FULL_TIME", label: "Full time" },
  { value: "PART_TIME", label: "Part time" },
  { value: "CONTRACT", label: "Contract" },
  { value: "FREELANCE", label: "Freelance" },
  { value: "INTERNSHIP", label: "Internship" },
  { value: "APPRENTICESHIP", label: "Apprenticeship" },
];

export const EDUCATION_LEVELS: Option[] = [
  { value: "SECONDARY", label: "Secondary" },
  { value: "VOCATIONAL", label: "Vocational" },
  { value: "ASSOCIATE", label: "Associate" },
  { value: "BACHELORS", label: "Bachelor's" },
  { value: "MASTERS", label: "Master's" },
  { value: "DOCTORATE", label: "Doctorate" },
  { value: "OTHER", label: "Other" },
];

// 0 to 10
export const SCORES: Option[] = Array.from({ length: 11 }, (_, i) => ({
  value: String(i),
  label: String(i),
}));

export const YEARS: Option[] = SCORES.map((o) => ({
  value: o.value,
  label: o.value === "10" ? "10+" : o.label,
}));

export function toOptions(rows: { id: string; name: string }[]): Option[] {
  return rows.map((r) => ({ value: r.id, label: r.name }));
}

export function labelFor(list: Option[], value: string) {
  return list.find((o) => o.value === value)?.label ?? value;
}