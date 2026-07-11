import type { Metadata } from "next";
import PasswordGeneratorClient from "./PasswordGeneratorClient";
import ToolPageLayout from "@/components/ToolPageLayout";
import AdSlot from "@/components/AdSlot";

export const metadata: Metadata = {
  title: "Free Random Password Generator Online",
  description:
    "Generate strong, secure, random passwords instantly. Free online password generator with customizable length and character options.",
};

export default function PasswordGeneratorPage() {
  return (
    <ToolPageLayout>
    <div className="mx-auto max-w-3xl px-4 py-2">
      <h1 className="mb-2 text-center text-3xl font-extrabold text-brand-dark">
        Password Generator
      </h1>
      <p className="mb-8 text-center text-gray-500">
        Create strong, random passwords to keep your accounts secure.
      </p>

      <PasswordGeneratorClient />

      <div className="mx-auto my-10 max-w-2xl">
        <AdSlot variant="square" />
      </div>

      <div className="mx-auto mt-2 max-w-2xl text-gray-700">
        <h2 className="mb-3 text-xl font-bold text-brand-dark">
          How to Use This Password Generator
        </h2>
        <p className="mb-4 leading-relaxed">
          Adjust the password length using the slider, choose which character
          types to include (uppercase letters, numbers, symbols), then click
          &quot;Generate Password&quot;. Click the Copy button to copy your
          new password to the clipboard.
        </p>

        <h2 className="mb-3 mt-6 text-xl font-bold text-brand-dark">
          Frequently Asked Questions
        </h2>
        <div className="space-y-4">
          <div>
            <h3 className="font-semibold text-brand-dark">
              What makes a password strong?
            </h3>
            <p className="text-gray-600">
              A strong password is at least 12-16 characters long and
              combines uppercase and lowercase letters, numbers, and symbols.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-brand-dark">
              Is my generated password stored anywhere?
            </h3>
            <p className="text-gray-600">
              No. Passwords are generated entirely in your browser and are
              never sent to or stored on any server.
            </p>
          </div>
        </div>
      </div>
    </div>
    </ToolPageLayout>
  );
}
