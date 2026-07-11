import type { Metadata } from "next";
import BmiCalculatorClient from "./BmiCalculatorClient";
import ToolPageLayout from "@/components/ToolPageLayout";
import AdSlot from "@/components/AdSlot";

export const metadata: Metadata = {
  title: "Free BMI Calculator Online",
  description:
    "Calculate your Body Mass Index (BMI) instantly using metric or imperial units. Free, simple, and private BMI calculator.",
};

export default function BmiCalculatorPage() {
  return (
    <ToolPageLayout>
    <div className="mx-auto max-w-3xl px-4 py-2">
      <h1 className="mb-2 text-center text-3xl font-extrabold text-ink">
        BMI Calculator
      </h1>
      <p className="mb-8 text-center text-ink/50">
        Calculate your Body Mass Index using metric or imperial units.
      </p>

      <BmiCalculatorClient />

      <div className="mx-auto my-10 max-w-2xl">
        <AdSlot variant="square" />
      </div>

      <div className="mx-auto mt-2 max-w-2xl text-ink/70">
        <h2 className="mb-3 text-xl font-bold text-ink">
          How to Use This BMI Calculator
        </h2>
        <p className="mb-4 leading-relaxed">
          Choose metric or imperial units, enter your height and weight, and
          your BMI updates instantly along with its general category. BMI is
          a simple screening measure based on height and weight — it does not
          account for muscle mass, body composition, age, or sex, so it is
          best used as a general starting point rather than a diagnosis.
          For a full picture of your health, talk with a doctor or qualified
          healthcare provider.
        </p>

        <h2 className="mb-3 mt-6 text-xl font-bold text-ink">
          Frequently Asked Questions
        </h2>
        <div className="space-y-4">
          <div>
            <h3 className="font-semibold text-ink">
              How is BMI calculated?
            </h3>
            <p className="text-ink/60">
              BMI is calculated as weight (kg) divided by height (m) squared,
              or in imperial units, weight (lb) divided by height (in)
              squared, multiplied by 703.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-ink">
              Is BMI an accurate measure of health?
            </h3>
            <p className="text-ink/60">
              BMI is a useful general screening tool, but it has limitations —
              it doesn&apos;t distinguish between muscle and fat. Athletes,
              for example, may have a high BMI without excess body fat.
            </p>
          </div>
        </div>
      </div>
    </div>
    </ToolPageLayout>
  );
}
