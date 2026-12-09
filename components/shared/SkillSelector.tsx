
"use client";

import { useMemo, useState } from "react";
import type { Option } from "@/lib/cvOptions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, X, ChevronDown, Check } from "lucide-react";

type SkillSelectorProps = {
  options: Option[];
  selectedIds: string[];
  onChange: (ids: string[]) => void;
};

export default function SkillSelector({
  options,
  selectedIds,
  onChange,
}: SkillSelectorProps) {
  const [search, setSearch] = useState("");
  const [open, setOpen] = useState(false);

  const selectedOptions = options.filter((option) =>
    selectedIds.includes(option.value)
  );

  const groupedOptions = useMemo(() => {
    const filtered = options.filter((option) =>
      option.label.toLowerCase().includes(search.toLowerCase())
    );

    return filtered.reduce<Record<string, Option[]>>((groups, option) => {
      const category = option.category || "Other";
      groups[category] ??= [];
      groups[category].push(option);
      return groups;
    }, {});
  }, [options, search]);

  function addSkill(id: string) {
  if (!selectedIds.includes(id)) {
    onChange([...selectedIds, id]);
  }

  setSearch("");
  setOpen(false);
}

  function removeSkill(id: string) {
    onChange(selectedIds.filter((selectedId) => selectedId !== id));
  }

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        {selectedOptions.map((skill) => (
          <span
            key={skill.value}
            className="inline-flex items-center gap-2 rounded-full border bg-secondary px-3 py-1.5 text-sm"
          >
            {skill.label}
            <button
              type="button"
              onClick={() => removeSkill(skill.value)}
              aria-label={`Remove ${skill.label}`}
              className="text-muted-foreground hover:text-foreground"
            >
              <X className="size-3.5" />
            </button>
          </span>
        ))}

        {selectedOptions.length === 0 && (
          <p className="text-sm text-muted-foreground">
            No skills selected yet.
          </p>
        )}
      </div>

      <div className="relative">
        <div className="flex items-center gap-2 rounded-lg border px-3">
          <Search className="size-4 text-muted-foreground" />

          <Input
            value={search}
            onChange={(event) => {
              setSearch(event.target.value);
              setOpen(true);
            }}
            onFocus={() => setOpen(true)}
            placeholder="Search skills..."
            className="border-0 shadow-none focus-visible:ring-0"
          />

          <ChevronDown className="size-4 text-muted-foreground" />
        </div>

        {open && (
          <>
            <button
              type="button"
              aria-label="Close skill selector"
              className="fixed inset-0 z-10 cursor-default"
              onClick={() => setOpen(false)}
            />

            <div className="absolute z-20 mt-2 max-h-64 w-full overflow-y-auto rounded-lg border bg-popover p-2 shadow-lg">
              {Object.entries(groupedOptions).map(([category, skills]) => (
                <div key={category} className="mb-2">
                  <p className="px-2 py-1 text-xs font-semibold text-muted-foreground">
                    {category}
                  </p>

                  {skills.map((skill) => {
                    const selected = selectedIds.includes(skill.value);

                    return (
                      <button
                        key={skill.value}
                        type="button"
                        disabled={selected}
                        onClick={() => addSkill(skill.value)}
                        className="flex w-full items-center justify-between rounded-md px-2 py-2 text-left text-sm hover:bg-accent disabled:cursor-default disabled:opacity-50"
                      >
                        {skill.label}
                        {selected && <Check className="size-4" />}
                      </button>
                    );
                  })}
                </div>
              ))}

              {Object.keys(groupedOptions).length === 0 && (
                <p className="p-3 text-center text-sm text-muted-foreground">
                  No matching skills found.
                </p>
              )}
            </div>
          </>
        )}
      </div>

      {selectedOptions.length > 0 && (
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={() => onChange([])}
        >
          Clear all skills
        </Button>
      )}
    </div>
  );
}
