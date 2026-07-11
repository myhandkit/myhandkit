import Link from "next/link";

const tools = [
  {
    href: "/tip-calculator",
    title: "Tip Calculator",
    description: "Split the bill and calculate the perfect tip instantly.",
    icon: "💵",
  },
  {
    href: "/age-calculator",
    title: "Age Calculator",
    description: "Find your exact age in years, months, and days.",
    icon: "🎂",
  },
  {
    href: "/word-counter",
    title: "Word Counter",
    description: "Count words, characters, and estimate reading time.",
    icon: "📝",
  },
  {
    href: "/password-generator",
    title: "Password Generator",
    description: "Create strong, random, secure passwords instantly.",
    icon: "🔒",
  },
  {
    href: "/percentage-calculator",
    title: "Percentage Calculator",
    description: "Solve any percentage calculation in seconds.",
    icon: "📊",
  },
];

export default function Home() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-14">
      <div className="mb-12 text-center">
        <h1 className="text-3xl font-extrabold text-brand-dark sm:text-4xl">
          Free Online Tools & Calculators
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-gray-600">
          Simple, fast, and free tools for everyday tasks. No sign-up required.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {tools.map((tool) => (
          <Link
            key={tool.href}
            href={tool.href}
            className="group rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
          >
            <div className="mb-3 text-3xl">{tool.icon}</div>
            <h2 className="mb-1 text-lg font-bold text-brand-dark group-hover:text-brand">
              {tool.title}
            </h2>
            <p className="text-sm text-gray-500">{tool.description}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
