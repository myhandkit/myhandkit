"use client";

import { useMemo, useState } from "react";

type Unit = "metric" | "imperial";

export default function BmiCalculatorClient() {
  const [unit, setUnit] = useState<Unit>("metric");
  const [heightCm, setHeightCm] = useState("170");
  const [weightKg, setWeightKg] = useState("70");
  const [heightFt, setHeightFt] = useState("5");
  const [heightIn, setHeightIn] = useState("7");
  const [weightLb, setWeightLb] = useState("154");

  const bmi = useMemo(() => {
    if (unit === "metric") {
      const h = parseFloat(heightCm) / 100;
      const w = parseFloat(weightKg);
      if (!h || !w) return null;
      return w / (h * h);
    } else {
      const ft = parseFloat(heightFt) || 0;
      const inch = parseFloat(heightIn) || 0;
      const totalInches = ft * 12 + inch;
      const w = parseFloat(weightLb);
      if (!totalInches || !w) return null;
      return (w / (totalInches * totalInches)) * 703;
    }
  }, [unit, heightCm, weightKg, heightFt, heightIn, weightLb]);

  const category = useMemo(() => {
    if (bmi === null) return null;
    if (bmi < 18.5) return { label: "Underweight", color: "text-brand" };
    if (bmi < 25) return { label: "Normal weight", color: "text-signal" };
    if (bmi < 30) return { label: "Overweight", color: "text-brand" };
    return { label: "Obesity", color: "text-brand" };
  }, [bmi]);

  return (
    <div className="mx-auto max-w-md border border-ink/15 bg-white p-6">
      <div className="mb-6 grid grid-cols-2 gap-2">
        {(["metric", "imperial"] as Unit[]).map((u) => (
          <button
            key={u}
            onClick={() => setUnit(u)}
            className={`border py-2 text-xs font-mono uppercase tracking-wide transition ${
              unit === u
                ? "border-brand bg-brand text-white"
                : "border-ink/15 bg-ink/[0.03] text-ink/60 hover:border-brand"
            }`}
          >
            {u === "metric" ? "Metric (cm / kg)" : "Imperial (ft / lb)"}
          </button>
        ))}
      </div>

      {unit === "metric" ? (
        <>
          <div className="mb-5">
            <label className="mb-1.5 block text-sm font-semibold text-ink/60">
              Height (cm)
            </label>
            <input
              type="number"
              inputMode="decimal"
              value={heightCm}
              onChange={(e) => setHeightCm(e.target.value)}
              className="w-full border-2 border-ink/15 px-4 py-3 text-lg outline-none focus:border-brand"
            />
          </div>
          <div className="mb-5">
            <label className="mb-1.5 block text-sm font-semibold text-ink/60">
              Weight (kg)
            </label>
            <input
              type="number"
              inputMode="decimal"
              value={weightKg}
              onChange={(e) => setWeightKg(e.target.value)}
              className="w-full border-2 border-ink/15 px-4 py-3 text-lg outline-none focus:border-brand"
            />
          </div>
        </>
      ) : (
        <>
          <div className="mb-5 grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1.5 block text-sm font-semibold text-ink/60">
                Height (ft)
              </label>
              <input
                type="number"
                inputMode="decimal"
                value={heightFt}
                onChange={(e) => setHeightFt(e.target.value)}
                className="w-full border-2 border-ink/15 px-4 py-3 text-lg outline-none focus:border-brand"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-semibold text-ink/60">
                Height (in)
              </label>
              <input
                type="number"
                inputMode="decimal"
                value={heightIn}
                onChange={(e) => setHeightIn(e.target.value)}
                className="w-full border-2 border-ink/15 px-4 py-3 text-lg outline-none focus:border-brand"
              />
            </div>
          </div>
          <div className="mb-5">
            <label className="mb-1.5 block text-sm font-semibold text-ink/60">
              Weight (lb)
            </label>
            <input
              type="number"
              inputMode="decimal"
              value={weightLb}
              onChange={(e) => setWeightLb(e.target.value)}
              className="w-full border-2 border-ink/15 px-4 py-3 text-lg outline-none focus:border-brand"
            />
          </div>
        </>
      )}

      <div className="border-l-2 border-brand bg-ink/[0.04] p-5 text-center">
        <div className="mb-1 font-mono text-[10px] uppercase tracking-widest text-ink/40">
          Your BMI
        </div>
        <div className="font-display text-3xl font-bold text-ink">
          {bmi === null ? "—" : bmi.toFixed(1)}
        </div>
        {category && (
          <div className={`mt-1 font-mono text-xs uppercase tracking-wide ${category.color}`}>
            {category.label}
          </div>
        )}
      </div>
    </div>
  );
}
