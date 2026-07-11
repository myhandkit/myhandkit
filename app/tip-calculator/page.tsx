import type { Metadata } from "next";
import TipCalculatorClient from "./TipCalculatorClient";
import ToolPageLayout from "@/components/ToolPageLayout";
import AdSlot from "@/components/AdSlot";

export const metadata: Metadata = {
  title: "Free Tip Calculator Online",
  description:
    "Calculate tips instantly and split the bill between friends. Free, fast, and easy-to-use online tip calculator.",
};

export default function TipCalculatorPage() {
  return (
    <ToolPageLayout>
    <div className="mx-auto max-w-3xl px-4 py-2">
      <h1 className="mb-2 text-center text-3xl font-extrabold text-brand-dark">
        Tip Calculator
      </h1>
      <p className="mb-8 text-center text-gray-500">
        Quickly calculate the tip and split the total bill among your group.
      </p>

      <TipCalculatorClient />

      <div className="mx-auto my-10 max-w-2xl">
        <AdSlot variant="square" />
      </div>

      <div className="mx-auto mt-2 max-w-2xl text-gray-700">
        <h2 className="mb-3 text-xl font-bold text-brand-dark">
          How to Use This Tip Calculator
        </h2>
        <p className="mb-4 leading-relaxed">
          Using this tip calculator is simple: enter your total bill amount,
          choose a tip percentage (or type in a custom percentage), and enter
          how many people are splitting the bill. The calculator instantly
          shows you the tip amount, the total bill including tip, and how
          much each person needs to pay.
        </p>

        <h2 className="mb-3 mt-6 text-xl font-bold text-brand-dark">
          Frequently Asked Questions
        </h2>
        <div className="space-y-4">
          <div>
            <h3 className="font-semibold text-brand-dark">
              What is a standard tip percentage in the US?
            </h3>
            <p className="text-gray-600">
              In the United States, a standard tip at restaurants is usually
              between 15% and 20% of the total bill, depending on the quality
              of service.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-brand-dark">
              Should I tip before or after tax?
            </h3>
            <p className="text-gray-600">
              Most people calculate the tip on the pre-tax amount, though some
              choose to tip on the total including tax for simplicity.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-brand-dark">
              How do I split a bill evenly?
            </h3>
            <p className="text-gray-600">
              Enter the number of people in the &quot;Number of People&quot;
              field, and the calculator will automatically divide the total
              bill (including tip) evenly between everyone.
            </p>
          </div>
        </div>
      </div>
    </div>
    </ToolPageLayout>
  );
}
