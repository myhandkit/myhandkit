import type { Metadata } from "next";
import WordCounterClient from "./WordCounterClient";
import ToolPageLayout from "@/components/ToolPageLayout";
import AdSlot from "@/components/AdSlot";

export const metadata: Metadata = {
  title: "Free Word Counter & Character Counter Online",
  description:
    "Count words, characters, sentences, and paragraphs instantly. Free online word counter with reading time estimator.",
};

export default function WordCounterPage() {
  return (
    <ToolPageLayout>
    <div className="mx-auto max-w-3xl px-4 py-2">
      <h1 className="mb-2 text-center text-3xl font-extrabold text-brand-dark">
        Word Counter
      </h1>
      <p className="mb-8 text-center text-gray-500">
        Count words, characters, and estimate reading time as you type.
      </p>

      <WordCounterClient />

      <div className="mx-auto my-10 max-w-2xl">
        <AdSlot variant="square" />
      </div>

      <div className="mx-auto mt-2 max-w-2xl text-gray-700">
        <h2 className="mb-3 text-xl font-bold text-brand-dark">
          How to Use This Word Counter
        </h2>
        <p className="mb-4 leading-relaxed">
          Type or paste your text into the box above. The counter updates
          live, showing the number of words, characters, sentences,
          paragraphs, and an estimated reading time based on an average
          reading speed of 200 words per minute.
        </p>

        <h2 className="mb-3 mt-6 text-xl font-bold text-brand-dark">
          Frequently Asked Questions
        </h2>
        <div className="space-y-4">
          <div>
            <h3 className="font-semibold text-brand-dark">
              Is this word counter free to use?
            </h3>
            <p className="text-gray-600">
              Yes, this tool is completely free with no sign-up required.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-brand-dark">
              How is reading time calculated?
            </h3>
            <p className="text-gray-600">
              Reading time is estimated based on an average reading speed of
              200 words per minute, which is typical for adult readers.
            </p>
          </div>
        </div>
      </div>
    </div>
    </ToolPageLayout>
  );
}
