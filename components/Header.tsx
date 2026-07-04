import Link from "next/link";

const navLinks = [
  { href: "#quote", label: "Quotes" },
  { href: "#why-us", label: "Why Us" },
  { href: "#contact", label: "Contact" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="#top" className="flex items-center gap-2">
          <span className="text-xl font-bold tracking-tight text-slate-900">
            Markus <span className="text-blue-600">iRepair</span>
          </span>
        </Link>

        <nav className="flex items-center gap-6">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hidden text-sm font-medium text-slate-600 transition-colors hover:text-blue-600 sm:inline"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#quote"
            className="rounded-full bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-700"
          >
            Get a Quote
          </a>
        </nav>
      </div>
    </header>
  );
}
