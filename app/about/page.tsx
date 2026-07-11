import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn more about MyHandKit and our free online tools.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-14">
      <h1 className="mb-6 text-3xl font-extrabold text-brand-dark">About MyHandKit</h1>
      <div className="space-y-4 leading-relaxed text-gray-700">
        <p>
          MyHandKit is a collection of free, simple, and fast online tools
          designed to help with everyday tasks. From calculating tips and
          ages to counting words and generating secure passwords, our goal is
          to provide reliable tools that work instantly, without any sign-up
          or download required.
        </p>
        <p>
          We believe useful tools should be accessible to everyone, free of
          charge. Our tools run entirely in your browser, meaning your data
          stays private and is never stored on our servers.
        </p>
        <p>
          We are constantly working on adding new tools to make your daily
          tasks easier. If there&apos;s a tool you&apos;d like to see, feel
          free to reach out through our contact page.
        </p>
      </div>
    </div>
  );
}
