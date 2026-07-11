import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy for MyHandKit.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-14">
      <h1 className="mb-6 text-3xl font-extrabold text-brand-dark">Privacy Policy</h1>
      <div className="space-y-4 leading-relaxed text-gray-700">
        <p>Last updated: {new Date().getFullYear()}</p>

        <h2 className="mt-6 text-lg font-bold text-brand-dark">Introduction</h2>
        <p>
          MyHandKit (&quot;we&quot;, &quot;our&quot;, or &quot;us&quot;)
          operates this website. This page informs you of our policies
          regarding the collection, use, and disclosure of information when
          you use our website.
        </p>

        <h2 className="mt-6 text-lg font-bold text-brand-dark">
          Information We Collect
        </h2>
        <p>
          Our tools run entirely in your browser. We do not collect, store,
          or transmit any personal data you enter into our calculators or
          tools (such as passwords generated or text entered).
        </p>

        <h2 className="mt-6 text-lg font-bold text-brand-dark">
          Cookies and Advertising
        </h2>
        <p>
          We may use third-party advertising companies, such as Google
          AdSense, to serve ads when you visit our website. These companies
          may use cookies to serve ads based on your prior visits to this
          website or other websites. Google&apos;s use of advertising cookies
          enables it and its partners to serve ads based on your visit to
          this site and/or other sites on the Internet. You may opt out of
          personalized advertising by visiting Google Ads Settings.
        </p>

        <h2 className="mt-6 text-lg font-bold text-brand-dark">
          Analytics
        </h2>
        <p>
          We may use third-party analytics services to understand how
          visitors use our website. These services may collect information
          such as your IP address, browser type, and pages visited.
        </p>

        <h2 className="mt-6 text-lg font-bold text-brand-dark">
          Changes to This Policy
        </h2>
        <p>
          We may update our Privacy Policy from time to time. We will notify
          you of any changes by posting the new Privacy Policy on this page.
        </p>

        <h2 className="mt-6 text-lg font-bold text-brand-dark">Contact Us</h2>
        <p>
          If you have any questions about this Privacy Policy, please contact
          us through our Contact page.
        </p>
      </div>
    </div>
  );
}
