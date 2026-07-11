"use client";

import { useState } from "react";

const LOWER = "abcdefghijklmnopqrstuvwxyz";
const UPPER = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const NUMBERS = "0123456789";
const SYMBOLS = "!@#$%^&*()_+-=[]{}|;:,.<>?";

export default function PasswordGeneratorClient() {
  const [length, setLength] = useState(16);
  const [useUpper, setUseUpper] = useState(true);
  const [useNumbers, setUseNumbers] = useState(true);
  const [useSymbols, setUseSymbols] = useState(true);
  const [password, setPassword] = useState("");
  const [copied, setCopied] = useState(false);

  const generate = () => {
    let chars = LOWER;
    if (useUpper) chars += UPPER;
    if (useNumbers) chars += NUMBERS;
    if (useSymbols) chars += SYMBOLS;

    let result = "";
    for (let i = 0; i < length; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setPassword(result);
    setCopied(false);
  };

  const copyToClipboard = async () => {
    if (!password) return;
    try {
      await navigator.clipboard.writeText(password);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const strength =
    length >= 16 && useUpper && useNumbers && useSymbols
      ? "Very Strong"
      : length >= 12 && (useUpper || useNumbers)
      ? "Strong"
      : length >= 8
      ? "Medium"
      : "Weak";

  return (
    <div className="mx-auto max-w-md rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
      <div className="mb-5 flex items-center gap-2 rounded-xl border-2 border-gray-200 p-3">
        <input
          readOnly
          value={password}
          placeholder="Click Generate to create a password"
          className="flex-1 bg-transparent font-mono text-base outline-none"
        />
        <button
          onClick={copyToClipboard}
          disabled={!password}
          className="rounded-lg bg-gray-100 px-3 py-1.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-200 disabled:opacity-40"
        >
          {copied ? "Copied!" : "Copy"}
        </button>
      </div>

      <div className="mb-5">
        <div className="mb-2 flex justify-between text-sm font-semibold text-gray-600">
          <span>Password Length</span>
          <span>{length}</span>
        </div>
        <input
          type="range"
          min={6}
          max={32}
          value={length}
          onChange={(e) => setLength(Number(e.target.value))}
          className="w-full accent-brand"
        />
      </div>

      <div className="mb-5 space-y-3">
        <label className="flex items-center gap-3 text-sm font-medium text-gray-700">
          <input
            type="checkbox"
            checked={useUpper}
            onChange={(e) => setUseUpper(e.target.checked)}
            className="h-4 w-4 accent-brand"
          />
          Include Uppercase Letters (A-Z)
        </label>
        <label className="flex items-center gap-3 text-sm font-medium text-gray-700">
          <input
            type="checkbox"
            checked={useNumbers}
            onChange={(e) => setUseNumbers(e.target.checked)}
            className="h-4 w-4 accent-brand"
          />
          Include Numbers (0-9)
        </label>
        <label className="flex items-center gap-3 text-sm font-medium text-gray-700">
          <input
            type="checkbox"
            checked={useSymbols}
            onChange={(e) => setUseSymbols(e.target.checked)}
            className="h-4 w-4 accent-brand"
          />
          Include Symbols (!@#$%...)
        </label>
      </div>

      <button
        onClick={generate}
        className="mb-4 w-full rounded-xl bg-brand py-3.5 font-bold text-white transition hover:opacity-90"
      >
        Generate Password
      </button>

      {password && (
        <div className="text-center text-sm font-semibold text-gray-500">
          Strength: <span className="text-brand">{strength}</span>
        </div>
      )}
    </div>
  );
}
