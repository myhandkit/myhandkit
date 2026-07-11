"use client";

import { useState } from "react";

type Results = {
  years: number;
  months: number;
  days: number;
  totalMonths: number;
  totalWeeks: number;
  totalDays: number;
  daysUntilBday: number;
};

export default function AgeCalculatorClient() {
  const [dob, setDob] = useState("");
  const [results, setResults] = useState<Results | null>(null);
  const [error, setError] = useState("");

  const calculateAge = () => {
    setError("");
    if (!dob) {
      setError("Please select your date of birth");
      return;
    }

    const birthDate = new Date(dob);
    const today = new Date();

    if (birthDate > today) {
      setError("Please enter a valid date of birth (not in the future)");
      return;
    }

    let years = today.getFullYear() - birthDate.getFullYear();
    let months = today.getMonth() - birthDate.getMonth();
    let days = today.getDate() - birthDate.getDate();

    if (days < 0) {
      months--;
      const lastMonth = new Date(today.getFullYear(), today.getMonth(), 0);
      days += lastMonth.getDate();
    }
    if (months < 0) {
      years--;
      months += 12;
    }

    const diffTime = Math.abs(today.getTime() - birthDate.getTime());
    const totalDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    const totalWeeks = Math.floor(totalDays / 7);
    const totalMonths = years * 12 + months;

    const nextBirthday = new Date(
      today.getFullYear(),
      birthDate.getMonth(),
      birthDate.getDate()
    );
    if (nextBirthday < today) {
      nextBirthday.setFullYear(today.getFullYear() + 1);
    }
    const daysUntilBday = Math.ceil(
      (nextBirthday.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)
    );

    setResults({
      years,
      months,
      days,
      totalMonths,
      totalWeeks,
      totalDays,
      daysUntilBday,
    });
  };

  return (
    <div className="mx-auto max-w-md rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
      <div className="mb-5">
        <label className="mb-1.5 block text-sm font-semibold text-gray-600">
          Date of Birth
        </label>
        <input
          type="date"
          value={dob}
          onChange={(e) => setDob(e.target.value)}
          className="w-full rounded-xl border-2 border-gray-200 px-4 py-3 text-lg outline-none focus:border-brand"
        />
      </div>

      {error && <p className="mb-4 text-sm text-red-500">{error}</p>}

      <button
        onClick={calculateAge}
        className="mb-5 w-full rounded-xl bg-brand py-3.5 font-bold text-white transition hover:opacity-90"
      >
        Calculate Age
      </button>

      {results && (
        <div className="rounded-xl bg-blue-50 p-5">
          <div className="mb-4 text-center text-2xl font-extrabold text-brand">
            {results.years} years, {results.months} months, {results.days} days
          </div>
          <div className="mb-2.5 flex justify-between text-sm text-gray-600">
            <span>Total Months</span>
            <span className="font-bold text-brand-dark">
              {results.totalMonths.toLocaleString()}
            </span>
          </div>
          <div className="mb-2.5 flex justify-between text-sm text-gray-600">
            <span>Total Weeks</span>
            <span className="font-bold text-brand-dark">
              {results.totalWeeks.toLocaleString()}
            </span>
          </div>
          <div className="mb-2.5 flex justify-between text-sm text-gray-600">
            <span>Total Days</span>
            <span className="font-bold text-brand-dark">
              {results.totalDays.toLocaleString()}
            </span>
          </div>
          <div className="my-3 h-px bg-blue-100" />
          <div className="flex justify-between">
            <span className="font-bold text-brand">Days Until Next Birthday</span>
            <span className="font-extrabold text-brand">
              {results.daysUntilBday} days
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
