import Link from "next/link";

const tools = [
  {
    href: "/tip-calculator",
    title: "Tip Calculator",
    description: "Split the bill and calculate the perfect tip instantly.",
    spec: "TIP / PCT",
  },
  {
    href: "/age-calculator",
    title: "Age Calculator",
    description: "Find your exact age in years, months, and days.",
    spec: "DATE / AGE",
  },
  {
    href: "/word-counter",
    title: "Word Counter",
    description: "Count words, characters, and estimate reading time.",
    spec: "TEXT / LEN",
  },
  {
    href: "/password-generator",
    title: "Password Generator",
    description: "Create strong, random, secure passwords instantly.",
    spec: "RAND / SEC",
  },
  {
    href: "/percentage-calculator",
    title: "Percentage Calculator",
    description: "Solve any percentage calculation in seconds.",
    spec: "PCT / CALC",
  },
  {
    href: "/unit-converter",
    title: "Unit Converter",
    description: "Convert length, weight, and temperature instantly.",
    spec: "UNIT / CONV",
  },
  {
    href: "/bmi-calculator",
    title: "BMI Calculator",
    description: "Calculate your Body Mass Index in metric or imperial.",
    spec: "BMI / CALC",
  },
];

export default function Home() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-16 sm:py-20">
      <div className="corner-frame mx-auto mb-16 max-w-2xl border border-ink/15 bg-paper/60 px-8 py-12 text-center">
        <p className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-brand">
          No sign-up · No install · Free
        </p>
        <h1 className="font-display text-3xl font-bold leading-tight text-ink sm:text-4xl">
          Free Online Tools &amp; Calculators
        </h1>
        <p className="mx-auto mt-4 max-w-md text-ink/60">
          A small, precise toolkit for everyday tasks — built to answer one
          question at a time, instantly.
        </p>
      </div>

      <div className="mb-6 flex items-center gap-3">
        <span className="font-mono text-xs uppercase tracking-wide text-ink/40">
          The Kit
        </span>
        <span className="h-px flex-1 bg-line" />
        <span className="font-mono text-xs text-ink/40">{tools.length} tools</span>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {tools.map((tool) => (
          <Link
            key={tool.href}
            href={tool.href}
            className="group relative border border-ink/15 bg-white/60 p-6 transition-all hover:-translate-y-0.5 hover:border-brand hover:shadow-[4px_4px_0_0_#B8863B]"
          >
            <div className="mb-4 flex items-center justify-between">
              <span className="font-mono text-[10px] tracking-wide text-ink/35">
                {tool.spec}
              </span>
              <span className="font-mono text-xs text-brand opacity-0 transition-opacity group-hover:opacity-100">
                →
              </span>
            </div>
            <h2 className="mb-1.5 font-display text-lg font-bold text-ink">
              {tool.title}
            </h2>
            <p className="text-sm leading-relaxed text-ink/55">{tool.description}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
