const features = [
  {
    title: "Quality Parts",
    description:
      "We use high-grade, carefully sourced components so your repair lasts — no cheap shortcuts that fail a month later.",
  },
  {
    title: "No Corners Cut",
    description:
      "Every device gets our full attention and a thorough job. We take the time to do it properly, the first time.",
  },
  {
    title: "Honest & Transparent",
    description:
      "Clear pricing, straight answers, and a free diagnostic. If a repair isn't worth it, we'll tell you.",
  },
];

export default function WhyUs() {
  return (
    <section id="why-us" className="bg-slate-50 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Why Choose Us
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-slate-600">
            At Markus iRepair, we believe your device deserves excellent work —
            not a rushed patch. We do the best job possible on every repair, cut
            no corners, and stand behind our craftsmanship. Above all, we&apos;re
            honest and transparent: you&apos;ll always get a fair price, a clear
            explanation of what needs fixing, and straight answers you can
            trust.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-100 text-blue-600">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={2}
                  stroke="currentColor"
                  className="h-6 w-6"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                  />
                </svg>
              </div>
              <h3 className="mt-4 text-lg font-semibold text-slate-900">
                {feature.title}
              </h3>
              <p className="mt-2 text-slate-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
