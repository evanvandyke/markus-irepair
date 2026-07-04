export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 sm:flex-row sm:px-6">
        <span className="text-lg font-bold tracking-tight text-slate-900">
          Markus <span className="text-blue-600">iRepair</span>
        </span>
        <p className="text-sm text-slate-500">
          © 2026 Markus iRepair. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
