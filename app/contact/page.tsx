import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with the MyHandKit team.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-14">
      <h1 className="mb-6 text-3xl font-extrabold text-brand-dark">Contact Us</h1>
      <div className="space-y-4 leading-relaxed text-gray-700">
        <p>
          Have a question, suggestion, or found an issue with one of our
          tools? We&apos;d love to hear from you.
        </p>
        <p>
          You can reach us by email at:{" "}
          <a
            href="mailto:contact@myhandkit.com"
            className="font-semibold text-brand hover:underline"
          >
            contact@myhandkit.com
          </a>
        </p>
      </div>
    </div>
  );
}
