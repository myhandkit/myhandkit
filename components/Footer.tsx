import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-ink/10 bg-ink text-paper/70">
      <div className="mx-auto max-w-5xl px-4 py-10">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <div className="flex items-center gap-2.5">
            <span className="flex h-7 w-7 items-center justify-center border-2 border-paper/40 text-[10px] font-mono text-paper/80">
              MHK
            </span>
            <p className="font-mono text-xs text-paper/50">
              &copy; {new Date().getFullYear()} MyHandKit — instruments for everyday tasks
            </p>
          </div>
          <div className="flex gap-6 font-mono text-xs uppercase tracking-wide">
            <Link href="/about" className="transition-colors hover:text-brand">
              About
            </Link>
            <Link href="/privacy-policy" className="transition-colors hover:text-brand">
              Privacy Policy
            </Link>
            <Link href="/contact" className="transition-colors hover:text-brand">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
