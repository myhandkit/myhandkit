import Link from "next/link";

export default function Header() {
  return (
    <header className="border-b border-gray-200 bg-white">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4">
        <Link href="/" className="text-xl font-extrabold text-brand-dark">
          MyHandKit
        </Link>
        <nav className="hidden gap-6 text-sm font-medium text-gray-600 sm:flex">
          <Link href="/" className="hover:text-brand">
            All Tools
          </Link>
          <Link href="/about" className="hover:text-brand">
            About
          </Link>
          <Link href="/contact" className="hover:text-brand">
            Contact
          </Link>
        </nav>
      </div>
    </header>
  );
}
