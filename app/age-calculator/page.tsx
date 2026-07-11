import type { Metadata } from "next";
import AgeCalculatorClient from "./AgeCalculatorClient";
import ToolPageLayout from "@/components/ToolPageLayout";
import AdSlot from "@/components/AdSlot";

export const metadata: Metadata = {
  title: "Free Age Calculator Online",
  description:
    "Calculate your exact age in years, months, and days. Free online age calculator with days until your next birthday.",
};

export default function AgeCalculatorPage() {
  return (
    <ToolPageLayout>
    <div className="mx-auto max-w-3xl px-4 py-2">
      <h1 className="mb-2 text-center text-3xl font-extrabold text-brand-dark">
        Age Calculator
      </h1>
      <p className="mb-8 text-center text-gray-500">
        Find out exactly how old you are, down to the day.
      </p>

      <AgeCalculatorClient />

      <div className="mx-auto my-10 max-w-2xl">
        <AdSlot variant="square" />
      </div>

      <div className="mx-auto mt-2 max-w-2xl text-gray-700">
        <h2 className="mb-3 text-xl font-bold text-brand-dark">
          How to Use This Age Calculator
        </h2>
        <p className="mb-4 leading-relaxed">
          Simply select your date of birth using the date picker above and
          click &quot;Calculate Age&quot;. The tool will instantly show your
          exact age in years, months, and days, along with your total age in
          months, weeks, and days, and how many days remain until your next
          birthday.
        </p>

        <h2 className="mb-3 mt-6 text-xl font-bold text-brand-dark">
          Frequently Asked Questions
        </h2>
        <div className="space-y-4">
          <div>
            <h3 className="font-semibold text-brand-dark">
              How is age calculated exactly?
            </h3>
            <p className="text-gray-600">
              Age is calculated by finding the difference between your date
              of birth and today&apos;s date, accounting for the exact number
              of days in each month and leap years.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-brand-dark">
              Why would I need to know my age in days or weeks?
            </h3>
            <p className="text-gray-600">
              Knowing your age in total days or weeks can be useful for
              milestone celebrations, medical calculations, or just for fun.
            </p>
          </div>
        </div>
      </div>
    </div>
    </ToolPageLayout>
  );
}
