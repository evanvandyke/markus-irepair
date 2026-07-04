import TechBackground from "@/components/TechBackground";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative isolate overflow-hidden bg-gradient-to-b from-blue-50 to-white"
    >
      <TechBackground />
      <div className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28 lg:py-32">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center rounded-full bg-blue-100 px-3 py-1 text-sm font-medium text-blue-700">
            Trusted local repair experts
          </span>
          <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
            Markus <span className="text-blue-600">iRepair</span>
          </h1>
          <p className="mt-6 text-lg text-slate-600 sm:text-xl">
            Fast, honest phone &amp; tablet repair. We fix iPhone, iPad,
            MacBook, Apple Watch, and Samsung devices — done right the first
            time.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="#quote"
              className="w-full rounded-full bg-blue-600 px-8 py-3.5 text-base font-semibold text-white shadow-md transition-colors hover:bg-blue-700 sm:w-auto"
            >
              Get a Quote
            </a>
            <a
              href="#contact"
              className="w-full rounded-full border border-slate-300 bg-white px-8 py-3.5 text-base font-semibold text-slate-700 transition-colors hover:border-blue-600 hover:text-blue-600 sm:w-auto"
            >
              Contact Us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
