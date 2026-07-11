"use client";

import { useMemo, useState } from "react";

type Mode = "percentOf" | "isWhatPercent" | "percentChange";

export default function PercentageCalculatorClient() {
  const [mode, setMode] = useState<Mode>("percentOf");

  const [a1, setA1] = useState("");
  const [a2, setA2] = useState("");

  const [b1, setB1] = useState("");
  const [b2, setB2] = useState("");

  const [c1, setC1] = useState("");
  const [c2, setC2] = useState("");

  const resultA = useMemo(() => {
    const x = parseFloat(a1);
    const y = parseFloat(a2);
    if (isNaN(x) || isNaN(y)) return null;
    return (x / 100) * y;
  }, [a1, a2]);

  const resultB = useMemo(() => {
    const x = parseFloat(b1);
    const y = parseFloat(b2);
    if (isNaN(x) || isNaN(y) || y === 0) return null;
    return (x / y) * 100;
  }, [b1, b2]);

  const resultC = useMemo(() => {
    const x = parseFloat(c1);
    const y = parseFloat(c2);
    if (isNaN(x) || isNaN(y) || x === 0) return null;
    return ((y - x) / x) * 100;
  }, [c1, c2]);

  const tabs: { id: Mode; label: string }[] = [
    { id: "percentOf", label: "X% of Y" },
    { id: "isWhatPercent", label: "X is what % of Y" },
    { id: "percentChange", label: "% Change" },
  ];

  return (
    <div className="mx-auto max-w-md rounded-none border border-ink/15 bg-white p-6 ">
      <div className="mb-6 grid grid-cols-3 gap-2">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setMode(tab.id)}
            className={`rounded-none border-2 py-2 text-xs font-semibold transition sm:text-sm ${
              mode === tab.id
                ? "border-brand bg-brand text-white"
                : "border-ink/15 bg-ink/5 text-ink/70 hover:border-brand"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {mode === "percentOf" && (
        <div>
          <div className="mb-3 flex items-center gap-2">
            <input
              type="number"
              value={a1}
              onChange={(e) => setA1(e.target.value)}
              placeholder="10"
              className="w-24 rounded-none border-2 border-ink/15 px-3 py-2.5 text-center outline-none focus:border-brand"
            />
            <span className="text-ink/50">% of</span>
            <input
              type="number"
              value={a2}
              onChange={(e) => setA2(e.target.value)}
              placeholder="200"
              className="flex-1 rounded-none border-2 border-ink/15 px-3 py-2.5 text-center outline-none focus:border-brand"
            />
          </div>
          <ResultBox
            value={resultA}
            label={`${a1 || "X"}% of ${a2 || "Y"} is`}
          />
        </div>
      )}

      {mode === "isWhatPercent" && (
        <div>
          <div className="mb-3 flex items-center gap-2">
            <input
              type="number"
              value={b1}
              onChange={(e) => setB1(e.target.value)}
              placeholder="50"
              className="flex-1 rounded-none border-2 border-ink/15 px-3 py-2.5 text-center outline-none focus:border-brand"
            />
            <span className="text-ink/50">is % of</span>
            <input
              type="number"
              value={b2}
              onChange={(e) => setB2(e.target.value)}
              placeholder="200"
              className="flex-1 rounded-none border-2 border-ink/15 px-3 py-2.5 text-center outline-none focus:border-brand"
            />
          </div>
          <ResultBox
            value={resultB}
            label={`${b1 || "X"} is what % of ${b2 || "Y"}`}
            suffix="%"
          />
        </div>
      )}

      {mode === "percentChange" && (
        <div>
          <div className="mb-3 flex items-center gap-2">
            <input
              type="number"
              value={c1}
              onChange={(e) => setC1(e.target.value)}
              placeholder="From: 100"
              className="flex-1 rounded-none border-2 border-ink/15 px-3 py-2.5 text-center outline-none focus:border-brand"
            />
            <span className="text-ink/50">&rarr;</span>
            <input
              type="number"
              value={c2}
              onChange={(e) => setC2(e.target.value)}
              placeholder="To: 120"
              className="flex-1 rounded-none border-2 border-ink/15 px-3 py-2.5 text-center outline-none focus:border-brand"
            />
          </div>
          <ResultBox value={resultC} label="Percentage Change" suffix="%" />
        </div>
      )}
    </div>
  );
}

function ResultBox({
  value,
  label,
  suffix = "",
}: {
  value: number | null;
  label: string;
  suffix?: string;
}) {
  return (
    <div className="mt-4 rounded-none border-l-2 border-brand bg-ink/[0.04] p-5 text-center">
      <div className="mb-1 text-xs font-medium text-ink/50">{label}</div>
      <div className="text-2xl font-extrabold text-brand">
        {value === null ? "—" : `${value.toFixed(2)}${suffix}`}
      </div>
    </div>
  );
}
