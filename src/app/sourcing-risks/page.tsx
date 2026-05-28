import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Sourcing Risks | chinamotor.org",
  description:
    "Review common China motor sourcing risks before deposit, production release, or shipment decisions.",
};

const riskGroups = [
  {
    title: "Quote-stage risks",
    description: "A low price is not a problem by itself. The problem is comparing prices without knowing which assumptions each supplier used.",
    items: [
      "Material grade, winding material, bearing selection, and lamination quality",
      "Efficiency, temperature-rise, insulation, and duty-cycle assumptions",
      "Testing method, acceptance criteria, and included documentation",
      "Packing, warranty handling, spare parts, and shipment responsibility",
    ],
  },
  {
    title: "Sample-stage risks",
    description: "A good sample should start the review, not end it. The sample must be connected to production controls.",
    items: [
      "Selected components used for the sample but not fixed for production",
      "Different test discipline between sample preparation and batch production",
      "Unclear approval record for drawings, nameplate data, and performance claims",
      "No agreed rule for component or sub-supplier substitution",
    ],
  },
  {
    title: "Document-stage risks",
    description: "Certificates and test reports need context. A document may exist but still not answer the purchasing question.",
    items: [
      "Document does not match the exact model, batch, application, or destination market",
      "Certification claim is broader than the actual product coverage",
      "Test report is outdated, incomplete, or based on different assumptions",
      "Supplier statement is accepted without checking supporting evidence",
    ],
  },
  {
    title: "Shipment-stage risks",
    description: "After shipment, the buyer has fewer practical options. Useful evidence should be reviewed before release.",
    items: [
      "Batch units differ from the approved sample",
      "Nameplate, packing, documents, and photos do not match the agreed requirement",
      "Inspection evidence is too general to support a decision",
      "Problems are discovered only after goods arrive or enter assembly",
    ],
  },
];

const timing = [
  {
    stage: "Before supplier comparison",
    focus: "Fix the application requirement, target market, expected documents, and important performance assumptions.",
  },
  {
    stage: "Before deposit or tooling",
    focus: "Review supplier claims, quotation assumptions, sample plan, substitution rules, and available evidence.",
  },
  {
    stage: "Before mass production",
    focus: "Define what must remain unchanged from the approved sample to the production batch.",
  },
  {
    stage: "Before shipment release",
    focus: "Review batch evidence while release, hold, rework, or further questions are still possible.",
  },
];

const reviewQuestions = [
  "What exact application is the motor expected to serve?",
  "Which assumptions are fixed and which are still open?",
  "Does the supplier evidence match the exact product and batch?",
  "What changed between quotation, sample, production, and shipment?",
  "Which risks can still be reviewed before the next decision?",
];

export default function SourcingRisksPage() {
  return (
    <main className="bg-white pt-28 pb-24">
      <section className="max-w-6xl mx-auto px-6">
        <p className="text-sm font-semibold text-brand-accent mb-4">Sourcing Risks</p>
        <h1 className="text-4xl md:text-5xl font-bold text-brand-dark mb-6">
          Motor sourcing risks usually appear before the shipment, not after it.
        </h1>
        <p className="text-lg text-brand-body leading-relaxed max-w-3xl mb-14">
          The purpose of this section is to organize the risks that should be reviewed before deposits, production release, or shipment decisions are made.
        </p>

        <div className="grid md:grid-cols-2 gap-6 mb-16">
          {riskGroups.map((group) => (
            <article key={group.title} className="rounded-xl border border-gray-200 p-6 shadow-sm">
              <h2 className="text-xl font-bold text-brand-dark mb-3">{group.title}</h2>
              <p className="text-brand-body leading-relaxed mb-5">{group.description}</p>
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

        <div className="mb-16">
          <h2 className="text-2xl font-bold text-brand-dark mb-6">When review work is most useful</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {timing.map((item) => (
              <article key={item.stage} className="rounded-xl border border-gray-200 bg-brand-light p-5">
                <h3 className="text-lg font-bold text-brand-dark mb-3">{item.stage}</h3>
                <p className="text-sm text-brand-body leading-relaxed">{item.focus}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          <article className="rounded-xl border border-gray-200 p-7 shadow-sm">
            <h2 className="text-2xl font-bold text-brand-dark mb-4">Useful review questions</h2>
            <ul className="space-y-3 text-brand-body leading-relaxed">
              {reviewQuestions.map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="mt-2 h-2 w-2 rounded-full bg-brand-accent shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>

          <article className="rounded-xl border border-gray-200 p-7 shadow-sm bg-brand-light">
            <h2 className="text-2xl font-bold text-brand-dark mb-4">What this page does not replace</h2>
            <p className="text-brand-body leading-relaxed mb-4">
              Risk review is not a substitute for formal product certification, destination-market compliance review, contract review, insurance, or final engineering validation.
            </p>
            <p className="text-brand-body leading-relaxed">
              It is a practical way to organize purchasing evidence before the next commercial or production decision is made.
            </p>
          </article>
        </div>

        <div className="rounded-xl bg-brand-dark p-8 text-white">
          <h2 className="text-2xl font-bold mb-3">Need to organize a sourcing risk question?</h2>
          <p className="text-gray-300 mb-6 max-w-2xl">
            Send the category, application, sourcing stage, supplier documents, and the main uncertainty. The first step is to decide whether the question fits the current review scope.
          </p>
          <Link href="/request-assessment" className="inline-flex bg-brand-accent text-white font-semibold px-8 py-3.5 rounded-lg hover:bg-brand-accent/90 transition-colors text-sm">
            Request Assessment
          </Link>
        </div>
      </section>
    </main>
  );
}
