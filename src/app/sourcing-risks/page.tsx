import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sourcing Risks | chinamotor.org",
  description:
    "Review common China motor sourcing risks before deposit, production release, or shipment decisions.",
};

const risks = [
  {
    title: "A low quote can hide changed assumptions",
    text: "Price comparison is useful only when materials, test method, efficiency target, duty cycle, documentation, and production controls are compared on the same basis.",
  },
  {
    title: "A good sample does not prove repeatable production",
    text: "Sample approval should be connected to production checkpoints, component substitution rules, and pre-shipment evidence before a batch is released.",
  },
  {
    title: "Certification claims still need context",
    text: "Documents must be checked against the exact product, application, batch, and destination-market requirement. Formal certification remains the work of qualified certification bodies.",
  },
  {
    title: "Shipment is often too late for discovery",
    text: "Many issues are easier to address before goods leave the factory. The review process should create useful evidence while decisions can still be changed.",
  },
];

export default function SourcingRisksPage() {
  return (
    <main className="bg-white pt-28 pb-24">
      <section className="max-w-5xl mx-auto px-6">
        <p className="text-sm font-semibold text-brand-accent mb-4">Sourcing Risks</p>
        <h1 className="text-4xl md:text-5xl font-bold text-brand-dark mb-6">
          Motor sourcing risks usually appear before the shipment, not after it.
        </h1>
        <p className="text-lg text-brand-body leading-relaxed max-w-3xl mb-14">
          The purpose of this section is to organize the risks that should be reviewed before deposits, production release, or shipment decisions are made.
        </p>

        <div className="grid md:grid-cols-2 gap-6">
          {risks.map((item) => (
            <article key={item.title} className="rounded-xl border border-gray-200 p-6 shadow-sm">
              <h2 className="text-xl font-bold text-brand-dark mb-3">{item.title}</h2>
              <p className="text-brand-body leading-relaxed">{item.text}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
