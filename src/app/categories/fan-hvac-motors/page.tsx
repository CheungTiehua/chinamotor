import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Fan and HVAC Motor Sourcing | chinamotor.org",
  description:
    "Fan and HVAC motor sourcing review points for noise, vibration, heat, bearings, balancing, batch consistency, and pre-shipment evidence.",
};

const useCases = [
  "Axial and centrifugal fan applications",
  "HVAC equipment and ventilation systems",
  "Air handling and appliance motor assemblies",
  "OEM applications where noise, heat, and repeatability matter",
];

const commonRisks = [
  {
    title: "Noise and vibration appear late",
    text: "A sample may sound acceptable in a simple check, while batch units reveal bearing noise, vibration, imbalance, or assembly variation under real operating conditions.",
  },
  {
    title: "Thermal performance is application dependent",
    text: "Temperature rise depends on airflow, enclosure, duty cycle, insulation class, speed, and installation context. A catalog claim alone may not describe the real application.",
  },
  {
    title: "Balancing and bearing choices are easy to overlook",
    text: "Bearing grade, lubrication, rotor balance, fan load, shaft tolerance, and mounting alignment can affect noise, lifetime, and warranty exposure.",
  },
  {
    title: "Batch consistency can differ from the approved sample",
    text: "Production may change bearings, winding details, balancing discipline, controller inputs, or test thresholds unless those assumptions are fixed before release.",
  },
];

const parameterGroups = [
  {
    title: "Application data",
    items: ["Fan type and airflow context", "Voltage, frequency, phase, and speed", "Duty cycle and operating temperature", "Noise and vibration expectations"],
  },
  {
    title: "Motor construction",
    items: ["Bearing type and expected life", "Insulation class and temperature-rise target", "Rotor balance and assembly method", "Mounting, shaft, frame, and protection details"],
  },
  {
    title: "Evidence before shipment",
    items: ["Sample approval record", "Noise or vibration check basis", "Batch test or inspection summary", "Nameplate, packing, photos, and document match"],
  },
];

const reviewScope = [
  "Clarify the operating context before supplier comparison",
  "Review supplier claims against datasheets, samples, and available test evidence",
  "Define which acoustic, thermal, bearing, and balancing assumptions must remain fixed",
  "Identify shipment-stage evidence that should be checked before release",
];

const limits = [
  "It does not replace formal product certification.",
  "It does not replace destination-market compliance review.",
  "It does not validate the buyer's complete fan or HVAC system design.",
  "It does not guarantee commercial or technical outcomes.",
];

export default function FanHvacMotorsPage() {
  return (
    <main className="bg-white pt-28 pb-24">
      <section className="max-w-6xl mx-auto px-6">
        <p className="text-sm font-semibold text-brand-accent mb-4">Fan and HVAC Motors</p>
        <h1 className="text-4xl md:text-5xl font-bold text-brand-dark mb-6">
          Fan and HVAC motor risk often appears as noise, heat, or inconsistent batches.
        </h1>
        <p className="text-lg text-brand-body leading-relaxed max-w-3xl mb-12">
          This category is useful for early review because performance is closely tied to application context, repeatable production, and evidence collected before shipment.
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
              A single fan or HVAC motor sample may not reveal acoustic, vibration, heat, or lifetime issues that appear across a production batch.
            </p>
            <p className="text-brand-body leading-relaxed">
              The review should define which bearing, balancing, winding, controller, test, and assembly assumptions must remain consistent when production starts.
            </p>
          </article>

          <article className="rounded-xl border border-gray-200 p-7 shadow-sm bg-brand-light">
            <h2 className="text-2xl font-bold text-brand-dark mb-4">Pre-shipment evidence</h2>
            <p className="text-brand-body leading-relaxed mb-4">
              Shipment-stage evidence should help determine whether the batch remains aligned with the approved sample and agreed assumptions.
            </p>
            <p className="text-brand-body leading-relaxed">
              Useful evidence may include inspection summaries, nameplate data, sample comparison records, packing photos, noise or vibration check notes, and document consistency.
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
          <h2 className="text-2xl font-bold mb-3">Need a fan or HVAC motor sourcing review?</h2>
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
