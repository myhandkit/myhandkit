"use client";

import { useState, useMemo } from "react";

export default function TipCalculatorClient() {
  const [bill, setBill] = useState("");
  const [tipPercent, setTipPercent] = useState("15");
  const [people, setPeople] = useState("1");

  const { tipAmount, total, perPerson } = useMemo(() => {
    const billNum = parseFloat(bill) || 0;
    const tipNum = parseFloat(tipPercent) || 0;
    const peopleNum = parseInt(people) || 1;

    const tipAmount = billNum * (tipNum / 100);
    const total = billNum + tipAmount;
    const perPerson = total / peopleNum;

    return { tipAmount, total, perPerson };
  }, [bill, tipPercent, people]);

  const presets = [10, 15, 18, 20];

  return (
    <div className="mx-auto max-w-md rounded-none border border-ink/15 bg-white p-6 ">
      <div className="mb-5">
        <label className="mb-1.5 block text-sm font-semibold text-ink/60">
          Bill Amount ($)
        </label>
        <input
          type="number"
          inputMode="decimal"
          value={bill}
          onChange={(e) => setBill(e.target.value)}
          placeholder="0.00"
          className="w-full rounded-none border-2 border-ink/15 px-4 py-3 text-lg outline-none focus:border-brand"
        />
      </div>

      <div className="mb-5">
        <label className="mb-1.5 block text-sm font-semibold text-ink/60">
          Tip Percentage
        </label>
        <div className="mb-2 grid grid-cols-4 gap-2">
          {presets.map((p) => (
            <button
              key={p}
              onClick={() => setTipPercent(String(p))}
              className={`rounded-none border-2 py-2.5 text-sm font-semibold transition ${
                tipPercent === String(p)
                  ? "border-brand bg-brand text-white"
                  : "border-ink/15 bg-ink/5 text-ink/70 hover:border-brand"
              }`}
            >
              {p}%
            </button>
          ))}
        </div>
        <input
          type="number"
          inputMode="decimal"
          value={tipPercent}
          onChange={(e) => setTipPercent(e.target.value)}
          placeholder="Custom %"
          className="w-full rounded-none border-2 border-ink/15 px-4 py-3 text-lg outline-none focus:border-brand"
        />
      </div>

      <div className="mb-5">
        <label className="mb-1.5 block text-sm font-semibold text-ink/60">
          Number of People
        </label>
        <input
          type="number"
          inputMode="numeric"
          min={1}
          value={people}
          onChange={(e) => setPeople(e.target.value)}
          className="w-full rounded-none border-2 border-ink/15 px-4 py-3 text-lg outline-none focus:border-brand"
        />
      </div>

      <div className="rounded-none border-l-2 border-brand bg-ink/[0.04] p-5">
        <div className="mb-2.5 flex justify-between text-sm text-ink/60">
          <span>Tip Amount</span>
          <span className="font-bold text-ink">${tipAmount.toFixed(2)}</span>
        </div>
        <div className="mb-2.5 flex justify-between text-sm text-ink/60">
          <span>Total Bill</span>
          <span className="font-bold text-ink">${total.toFixed(2)}</span>
        </div>
        <div className="my-3 h-px bg-blue-100" />
        <div className="flex justify-between">
          <span className="font-bold text-brand">Per Person</span>
          <span className="text-xl font-extrabold text-brand">
            ${perPerson.toFixed(2)}
          </span>
        </div>
      </div>
    </div>
  );
}
