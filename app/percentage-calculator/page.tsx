import type { Metadata } from "next";
import PercentageCalculatorClient from "./PercentageCalculatorClient";
import ToolPageLayout from "@/components/ToolPageLayout";
import AdSlot from "@/components/AdSlot";

export const metadata: Metadata = {
  title: "Free Percentage Calculator Online",
  description:
    "Calculate percentages instantly: find X% of Y, what percent one number is of another, or percentage change between two values.",
};

export default function PercentageCalculatorPage() {
  return (
    <ToolPageLayout>
    <div className="mx-auto max-w-3xl px-4 py-2">
      <h1 className="mb-2 text-center text-3xl font-extrabold text-brand-dark">
        Percentage Calculator
      </h1>
      <p className="mb-8 text-center text-gray-500">
        Solve any percentage calculation quickly and accurately.
      </p>

      <PercentageCalculatorClient />

      <div className="mx-auto my-10 max-w-2xl">
        <AdSlot variant="square" />
      </div>

      <div className="mx-auto mt-2 max-w-2xl text-gray-700">
        <h2 className="mb-3 text-xl font-bold text-brand-dark">
          How to Use This Percentage Calculator
        </h2>
        <p className="mb-4 leading-relaxed">
          Choose one of the three calculation modes above the input fields:
          find what X% of a number is, find what percentage one number is of
          another, or calculate the percentage change between two values.
          Enter your numbers and the result updates instantly.
        </p>

        <h2 className="mb-3 mt-6 text-xl font-bold text-brand-dark">
          Frequently Asked Questions
        </h2>
        <div className="space-y-4">
          <div>
            <h3 className="font-semibold text-brand-dark">
              How do I calculate a percentage increase?
            </h3>
            <p className="text-gray-600">
              Use the &quot;% Change&quot; tab, enter the original value in
              the first box and the new value in the second box. A positive
              result means an increase, a negative result means a decrease.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-brand-dark">
              What is the formula for percentage of a number?
            </h3>
            <p className="text-gray-600">
              To find X% of Y, multiply Y by X and divide by 100. For
              example, 20% of 150 is (20 &times; 150) / 100 = 30.
            </p>
          </div>
        </div>
      </div>
    </div>
    </ToolPageLayout>
  );
}
