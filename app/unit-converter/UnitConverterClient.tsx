"use client";

import { useMemo, useState } from "react";

type Category = "length" | "weight" | "temperature";

const LENGTH_UNITS = {
  meters: 1,
  kilometers: 1000,
  centimeters: 0.01,
  miles: 1609.34,
  yards: 0.9144,
  feet: 0.3048,
  inches: 0.0254,
} as const;

const WEIGHT_UNITS = {
  kilograms: 1,
  grams: 0.001,
  pounds: 0.453592,
  ounces: 0.0283495,
  stone: 6.35029,
} as const;

type LengthUnit = keyof typeof LENGTH_UNITS;
type WeightUnit = keyof typeof WEIGHT_UNITS;

function convertTemp(value: number, from: string, to: string) {
  let celsius: number;
  if (from === "celsius") celsius = value;
  else if (from === "fahrenheit") celsius = ((value - 32) * 5) / 9;
  else celsius = value - 273.15;

  if (to === "celsius") return celsius;
  if (to === "fahrenheit") return (celsius * 9) / 5 + 32;
  return celsius + 273.15;
}

const labels: Record<string, string> = {
  meters: "Meters",
  kilometers: "Kilometers",
  centimeters: "Centimeters",
  miles: "Miles",
  yards: "Yards",
  feet: "Feet",
  inches: "Inches",
  kilograms: "Kilograms",
  grams: "Grams",
  pounds: "Pounds",
  ounces: "Ounces",
  stone: "Stone",
  celsius: "Celsius",
  fahrenheit: "Fahrenheit",
  kelvin: "Kelvin",
};

export default function UnitConverterClient() {
  const [category, setCategory] = useState<Category>("length");
  const [value, setValue] = useState("1");
  const [fromUnit, setFromUnit] = useState("meters");
  const [toUnit, setToUnit] = useState("feet");

  const unitOptions = useMemo(() => {
    if (category === "length") return Object.keys(LENGTH_UNITS);
    if (category === "weight") return Object.keys(WEIGHT_UNITS);
    return ["celsius", "fahrenheit", "kelvin"];
  }, [category]);

  const result = useMemo(() => {
    const num = parseFloat(value);
    if (isNaN(num)) return null;

    if (category === "length") {
      const meters = num * LENGTH_UNITS[fromUnit as LengthUnit];
      return meters / LENGTH_UNITS[toUnit as LengthUnit];
    }
    if (category === "weight") {
      const kg = num * WEIGHT_UNITS[fromUnit as WeightUnit];
      return kg / WEIGHT_UNITS[toUnit as WeightUnit];
    }
    return convertTemp(num, fromUnit, toUnit);
  }, [value, category, fromUnit, toUnit]);

  const setCat = (cat: Category) => {
    setCategory(cat);
    if (cat === "length") {
      setFromUnit("meters");
      setToUnit("feet");
    } else if (cat === "weight") {
      setFromUnit("kilograms");
      setToUnit("pounds");
    } else {
      setFromUnit("celsius");
      setToUnit("fahrenheit");
    }
  };

  return (
    <div className="mx-auto max-w-md border border-ink/15 bg-white p-6">
      <div className="mb-6 grid grid-cols-3 gap-2">
        {(["length", "weight", "temperature"] as Category[]).map((cat) => (
          <button
            key={cat}
            onClick={() => setCat(cat)}
            className={`border py-2 text-xs font-mono uppercase tracking-wide transition ${
              category === cat
                ? "border-brand bg-brand text-white"
                : "border-ink/15 bg-ink/[0.03] text-ink/60 hover:border-brand"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="mb-5">
        <label className="mb-1.5 block text-sm font-semibold text-ink/60">
          Value
        </label>
        <input
          type="number"
          inputMode="decimal"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          className="w-full border-2 border-ink/15 px-4 py-3 text-lg outline-none focus:border-brand"
        />
      </div>

      <div className="mb-5 grid grid-cols-2 gap-3">
        <div>
          <label className="mb-1.5 block text-sm font-semibold text-ink/60">
            From
          </label>
          <select
            value={fromUnit}
            onChange={(e) => setFromUnit(e.target.value)}
            className="w-full border-2 border-ink/15 px-3 py-3 outline-none focus:border-brand"
          >
            {unitOptions.map((u) => (
              <option key={u} value={u}>
                {labels[u]}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-semibold text-ink/60">
            To
          </label>
          <select
            value={toUnit}
            onChange={(e) => setToUnit(e.target.value)}
            className="w-full border-2 border-ink/15 px-3 py-3 outline-none focus:border-brand"
          >
            {unitOptions.map((u) => (
              <option key={u} value={u}>
                {labels[u]}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="border-l-2 border-brand bg-ink/[0.04] p-5 text-center">
        <div className="mb-1 font-mono text-[10px] uppercase tracking-widest text-ink/40">
          Result
        </div>
        <div className="font-display text-2xl font-bold text-brand">
          {result === null
            ? "—"
            : `${result.toLocaleString(undefined, { maximumFractionDigits: 4 })} ${labels[toUnit]}`}
        </div>
      </div>
    </div>
  );
}
