import type { Metadata } from "next";
import UnitConverterClient from "./UnitConverterClient";
import ToolPageLayout from "@/components/ToolPageLayout";
import AdSlot from "@/components/AdSlot";

export const metadata: Metadata = {
  title: "Free Unit Converter Online",
  description:
    "Convert length, weight, and temperature units instantly. Free online unit converter for meters, feet, kilograms, pounds, Celsius, Fahrenheit, and more.",
};

export default function UnitConverterPage() {
  return (
    <ToolPageLayout>
    <div className="mx-auto max-w-3xl px-4 py-2">
      <h1 className="mb-2 text-center text-3xl font-extrabold text-ink">
        Unit Converter
      </h1>
      <p className="mb-8 text-center text-ink/50">
        Convert length, weight, and temperature between common units instantly.
      </p>

      <UnitConverterClient />

      <div className="mx-auto my-10 max-w-2xl">
        <AdSlot variant="square" />
      </div>

      <div className="mx-auto mt-2 max-w-2xl text-ink/70">
        <h2 className="mb-3 text-xl font-bold text-ink">
          How to Use This Unit Converter
        </h2>
        <p className="mb-4 leading-relaxed">
          Choose a category — length, weight, or temperature — then select the
          unit you&apos;re converting from and the unit you want to convert
          to. Enter a value and the result updates instantly.
        </p>

        <h2 className="mb-3 mt-6 text-xl font-bold text-ink">
          Frequently Asked Questions
        </h2>
        <div className="space-y-4">
          <div>
            <h3 className="font-semibold text-ink">
              How do I convert meters to feet?
            </h3>
            <p className="text-ink/60">
              Select &quot;Length&quot;, set &quot;From&quot; to Meters and
              &quot;To&quot; to Feet, then enter your value. One meter equals
              approximately 3.28 feet.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-ink">
              How do I convert Celsius to Fahrenheit?
            </h3>
            <p className="text-ink/60">
              Select &quot;Temperature&quot;, set &quot;From&quot; to Celsius
              and &quot;To&quot; to Fahrenheit. The formula used is
              (°C × 9/5) + 32.
            </p>
          </div>
        </div>
      </div>
    </div>
    </ToolPageLayout>
  );
}
