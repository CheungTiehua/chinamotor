import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Pump Motor Sourcing | chinamotor.org",
  description:
    "Pump motor sourcing review points for application requirements, insulation, bearings, sample consistency, and pre-shipment evidence.",
};

const useCases = [
  "Water pumps and circulation pumps",
  "Agricultural and irrigation pump systems",
  "Industrial pump assemblies",
  "OEM pump applications that require stable repeat orders",
];

const commonRisks = [
  {
    title: "Unclear operating conditions",
    text: "A motor that appears acceptable on a datasheet may be unsuitable if load profile, ambient temperature, duty cycle, voltage, frequency, or pump curve assumptions are not defined early.",
  },
  {
    title: "Heat and insulation mismatch",
    text: "Temperature rise, insulation class, enclosure protection, cooling condition, and expected service life should be reviewed together, not as isolated catalog claims.",
  },
  {
    title: "Bearing and shaft assumptions",
    text: "Bearing selection, shaft dimensions, mounting, frame compatibility, axial or radial load assumptions, and sealing requirements can create problems after assembly.",
  },
  {
    title: "Sample-to-batch drift",
    text: "The approved sample may not prove that the production batch uses the same materials, winding details, bearing grade, test method, or process discipline.",
  },
];

const parameterGroups = [
  {
    title: "Application data",
    items: ["Pump type and duty cycle", "Load profile and starting condition", "Ambient temperature and working environment", "Voltage, frequency, phase, and speed"],
  },
  {
    title: "Motor construction",
    items: ["Insulation class and temperature-rise target", "Bearing specification and expected life", "Shaft, frame, mounting, and enclosure details", "Cooling method and protection rating"],
  },
  {
    title: "Evidence before shipment",
    items: ["Sample approval record", "Batch consistency evidence", "Final inspection or test summary", "Photos, nameplate data, packing, and document match"],
  },
];

const reviewScope = [
  "Clarify application requirements before supplier comparison",
  "Review supplier claims against drawings, datasheets, samples, and documents",
  "Define what must stay consistent from approved sample to production batch",
  "Identify pre-shipment evidence that should be reviewed before release",
];

const limits = [
  "It does not replace formal product certification.",
  "It does not replace destination-market compliance review.",
  "It does not validate the buyer's complete pump system design.",
  "It does not guarantee commercial or technical outcomes.",
];

export default function PumpMotorsPage() {
  return (
    <main className="bg-white pt-28 pb-24">
      <section className="max-w-6xl mx-auto px-6">
        <p className="text-sm font-semibold text-brand-accent mb-4">Pump Motors</p>
        <h1 className="text-4xl md:text-5xl font-bold text-brand-dark mb-6">
          Pump motor sourcing requires more than matching a catalog model.
        </h1>
        <p className="text-lg text-brand-body leading-relaxed max-w-3xl mb-12">
          Pump motors are a practical early focus because the application can usually be defined clearly and several recurring risks can be reviewed before production or shipment.
        </p>

        <div className="grid lg:grid-cols-4 gap-4 mb-14">
          {useCases.map((item) => (
            <div key={item} className="rounded-xl border border-gray-200 bg-brand-light p-5 text-sm font-medium text-brand-dark">
              {item}
            </div>
          ))}
        </div>

        <div className="mb-16">
          <h2 className="text-2xl font-bold text-brand-dark mb-6">Common sourcing risks</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {commonRisks.map((risk) => (
              <article key={risk.title} className="rounded-xl border border-gray-200 p-6 shadow-sm">
                <h3 className="text-lg font-bold text-brand-dark mb-3">{risk.title}</h3>
                <p className="text-brand-body leading-relaxed">{risk.text}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="mb-16">
          <h2 className="text-2xl font-bold text-brand-dark mb-6">Parameters that should be fixed early</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {parameterGroups.map((group) => (
              <article key={group.title} className="rounded-xl border border-gray-200 p-6 shadow-sm">
                <h3 className="text-lg font-bold text-brand-dark mb-4">{group.title}</h3>
                <ul className="space-y-3 text-brand-body leading-relaxed">
                  {group.items.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span className="mt-2 h-2 w-2 rounded-full bg-brand-accent shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          <article className="rounded-xl border border-gray-200 p-7 shadow-sm">
            <h2 className="text-2xl font-bold text-brand-dark mb-4">Sample-to-production review</h2>
            <p className="text-brand-body leading-relaxed mb-4">
              A pump motor sample can pass basic checks while the production batch later changes materials, winding details, bearing grade, varnishing, testing discipline, or sub-supplier inputs.
            </p>
            <p className="text-brand-body leading-relaxed">
              The useful question is not only whether the sample works. It is which characteristics must remain fixed when the supplier moves from sample preparation to repeatable batch production.
            </p>
          </article>

          <article className="rounded-xl border border-gray-200 p-7 shadow-sm bg-brand-light">
            <h2 className="text-2xl font-bold text-brand-dark mb-4">Pre-shipment evidence</h2>
            <p className="text-brand-body leading-relaxed mb-4">
              Evidence should be requested while the buyer can still decide whether to release, hold, rework, or ask further questions about the batch.
            </p>
            <p className="text-brand-body leading-relaxed">
              Useful evidence may include batch test summaries, photos, nameplate checks, packing details, document consistency, and confirmation that approved sample assumptions were not changed without review.
            </p>
          </article>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          <article className="rounded-xl border border-gray-200 p-7 shadow-sm">
            <h2 className="text-2xl font-bold text-brand-dark mb-4">Review scope</h2>
            <ul className="space-y-3 text-brand-body leading-relaxed">
              {reviewScope.map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="mt-2 h-2 w-2 rounded-full bg-brand-accent shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>

          <article className="rounded-xl border border-gray-200 p-7 shadow-sm bg-brand-light">
            <h2 className="text-2xl font-bold text-brand-dark mb-4">Scope limits</h2>
            <ul className="space-y-3 text-brand-body leading-relaxed">
              {limits.map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="mt-2 h-2 w-2 rounded-full bg-brand-accent shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>
        </div>

        <div className="rounded-xl bg-brand-dark p-8 text-white">
          <h2 className="text-2xl font-bold mb-3">Need a pump motor sourcing review?</h2>
          <p className="text-gray-300 mb-6 max-w-2xl">
            Send the application, supplier stage, known specifications, and main concern. The first step is to decide whether the request fits the current review scope.
          </p>
          <Link href="/request-assessment" className="inline-flex bg-brand-accent text-white font-semibold px-8 py-3.5 rounded-lg hover:bg-brand-accent/90 transition-colors text-sm">
            Request Assessment
          </Link>
        </div>
      </section>
    </main>
  );
}
