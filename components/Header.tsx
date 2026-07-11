import Link from "next/link";

export default function Header() {
  return (
    <header className="sticky top-0 z-20 border-b border-ink/10 bg-paper/90 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4">
        <Link href="/" className="group flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center border-2 border-ink text-xs font-mono font-medium text-ink transition-colors group-hover:border-brand group-hover:text-brand">
            MHK
          </span>
          <span className="font-display text-lg font-bold tracking-tight text-ink">
            MyHandKit
          </span>
        </Link>
        <nav className="hidden gap-7 font-mono text-xs uppercase tracking-wide text-ink/60 sm:flex">
          <Link href="/" className="transition-colors hover:text-brand">
            All Tools
          </Link>
          <Link href="/about" className="transition-colors hover:text-brand">
            About
          </Link>
          <Link href="/contact" className="transition-colors hover:text-brand">
            Contact
          </Link>
        </nav>
      </div>
      <div className="ruler-divider" />
    </header>
  );
}
