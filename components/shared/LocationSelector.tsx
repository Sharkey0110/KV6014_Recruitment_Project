
"use client";

import { useMemo, useState } from "react";
import { City, Country } from "country-state-city";
import { Search, ChevronDown, Check, X } from "lucide-react";
import { Input } from "@/components/ui/input";

type LocationSelectorProps = {
  country: string;
  city: string;
  onCountryChange: (country: string) => void;
  onCityChange: (city: string) => void;
};

export default function LocationSelector({
  country,
  city,
  onCountryChange,
  onCityChange,
}: LocationSelectorProps) {
  const [countrySearch, setCountrySearch] = useState("");
  const [citySearch, setCitySearch] = useState("");
  const [countryOpen, setCountryOpen] = useState(false);
  const [cityOpen, setCityOpen] = useState(false);

  const countries = useMemo(
    () => Country.getAllCountries(),
    []
  );

  const selectedCountry = countries.find(
    (item) => item.isoCode === country
  );

  const filteredCountries = countries.filter((item) =>
    item.name.toLowerCase().includes(countrySearch.toLowerCase())
  );

  const cities = useMemo(
    () => selectedCountry
      ? City.getCitiesOfCountry(selectedCountry.isoCode) ?? []
      : [],
    [selectedCountry]
  );

  const filteredCities = cities.filter((item) =>
    item.name.toLowerCase().includes(citySearch.toLowerCase())
  );

  function selectCountry(code: string) {
    onCountryChange(code);
    onCityChange("");
    setCountrySearch("");
    setCitySearch("");
    setCountryOpen(false);
  }

  function selectCity(name: string) {
    onCityChange(name);
    setCitySearch("");
    setCityOpen(false);
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {/* Country selector */}
      <div className="relative space-y-2">
        <label className="text-sm font-medium">Country</label>

        <div className="flex items-center gap-2 rounded-lg border px-3">
          <Search className="size-4 text-muted-foreground" />
          <Input
            value={countryOpen ? countrySearch : selectedCountry?.name ?? ""}
            onChange={(event) => {
              setCountrySearch(event.target.value);
              setCountryOpen(true);
            }}
            onFocus={() => setCountryOpen(true)}
            placeholder="Search countries..."
            className="border-0 shadow-none focus-visible:ring-0"
          />
          {country && (
            <button
              type="button"
              onClick={() => {
                onCountryChange("");
                onCityChange("");
              }}
              aria-label="Clear country"
            >
              <X className="size-4 text-muted-foreground" />
            </button>
          )}
          <ChevronDown className="size-4 text-muted-foreground" />
        </div>

        {countryOpen && (
          <>
            <button
              type="button"
              aria-label="Close country selector"
              className="fixed inset-0 z-10 cursor-default"
              onClick={() => setCountryOpen(false)}
            />
            <div className="absolute z-20 mt-1 max-h-60 w-full overflow-y-auto rounded-lg border bg-popover p-1 shadow-lg">
              {filteredCountries.map((item) => (
                <button
                  key={item.isoCode}
                  type="button"
                  onClick={() => selectCountry(item.isoCode)}
                  className="flex w-full items-center justify-between rounded-md px-3 py-2 text-left text-sm hover:bg-accent"
                >
                  {item.name}
                  {country === item.isoCode && (
                    <Check className="size-4" />
                  )}
                </button>
              ))}
              {filteredCountries.length === 0 && (
                <p className="p-3 text-sm text-muted-foreground">
                  No countries found.
                </p>
              )}
            </div>
          </>
        )}
      </div>

      {/* City selector */}
      <div className="relative space-y-2">
        <label className="text-sm font-medium">City</label>

        <div className="flex items-center gap-2 rounded-lg border px-3">
          <Search className="size-4 text-muted-foreground" />
          <Input
            value={cityOpen ? citySearch : city}
            onChange={(event) => {
              setCitySearch(event.target.value);
              setCityOpen(true);
            }}
            onFocus={() => country && setCityOpen(true)}
            placeholder={
              country ? "Search cities..." : "Select a country first"
            }
            disabled={!country}
            className="border-0 shadow-none focus-visible:ring-0"
          />
          {city && (
            <button
              type="button"
              onClick={() => onCityChange("")}
              aria-label="Clear city"
            >
              <X className="size-4 text-muted-foreground" />
            </button>
          )}
          <ChevronDown className="size-4 text-muted-foreground" />
        </div>

        {cityOpen && country && (
          <>
            <button
              type="button"
              aria-label="Close city selector"
              className="fixed inset-0 z-10 cursor-default"
              onClick={() => setCityOpen(false)}
            />
            <div className="absolute z-20 mt-1 max-h-60 w-full overflow-y-auto rounded-lg border bg-popover p-1 shadow-lg">
              {filteredCities.slice(0, 100).map((item, index) => (
                <button
                  key={`${item.name}-${index}`}
                  type="button"
                  onClick={() => selectCity(item.name)}
                  className="flex w-full items-center justify-between rounded-md px-3 py-2 text-left text-sm hover:bg-accent"
                >
                  {item.name}
                  {city === item.name && (
                    <Check className="size-4" />
                  )}
                </button>
              ))}
              {filteredCities.length === 0 && (
                <p className="p-3 text-sm text-muted-foreground">
                  No cities found.
                </p>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
