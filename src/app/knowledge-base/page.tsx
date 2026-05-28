import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Knowledge Base | chinamotor.org",
  description:
    "Motor sourcing knowledge base covering procurement risk, selected categories, verification framework, and sourcing assessment preparation.",
};

const groups = [
  {
    title: "Sourcing risk fundamentals",
    description: "Start here when the main question is whether a quote, sample, document, or shipment-stage decision needs further review.",
    items: [
      {
        title: "Sourcing Risks",
        href: "/sourcing-risks",
        text: "Low quotes, sample-to-batch drift, certification-claim context, and why shipment can be too late for discovery.",
      },
      {
        title: "The Real Cost of the Lowest Motor Quote",
        href: "/sourcing-risks",
        text: "Why the lowest unit price may hide material, testing, documentation, or production-control assumptions.",
      },
      {
        title: "Sample-to-Production Consistency",
        href: "/sourcing-risks",
        text: "How sample approval should connect to production checkpoints and pre-shipment evidence.",
      },
    ],
  },
  {
    title: "Category review notes",
    description: "Use these pages when the motor category is already known and the sourcing question needs practical review points.",
    items: [
      {
        title: "Motor Categories",
        href: "/categories",
        text: "Why the site focuses on selected categories rather than a full motor catalog.",
      },
      {
        title: "Pump Motor Sourcing",
        href: "/categories/pump-motors",
        text: "Application requirements, insulation, bearings, sample consistency, and pre-shipment evidence for pump motors.",
      },
      {
        title: "Fan and HVAC Motor Sourcing",
        href: "/categories/fan-hvac-motors",
        text: "Noise, vibration, heat, bearings, balancing, batch consistency, and shipment-stage evidence.",
      },
    ],
  },
  {
    title: "Framework and engagement boundaries",
    description: "Use these pages to understand what a structured sourcing review can and cannot do.",
    items: [
      {
        title: "Verification Framework",
        href: "/verification-framework",
        text: "Supplier capability, document review, sample evidence, production-stage checkpoints, and scope limits.",
      },
      {
        title: "Request Assessment",
        href: "/request-assessment",
        text: "What project information to send before deciding whether a sourcing review fits the current scope.",
      },
    ],
  },
];

const intakeQuestions = [
  "What motor category and application are involved?",
  "Which stage is the purchase in: search, quote comparison, sample review, pilot order, or batch production?",
  "What is the main uncertainty: price, supplier claims, sample consistency, certification claim, or shipment evidence?",
  "Which documents, drawings, datasheets, or quotations are already available?",
];

export default function KnowledgeBasePage() {
  return (
    <main className="bg-white pt-28 pb-24">
      <section className="max-w-6xl mx-auto px-6">
        <p className="text-sm font-semibold text-brand-accent mb-4">Knowledge Base</p>
        <h1 className="text-4xl md:text-5xl font-bold text-brand-dark mb-6">
          Notes for motor sourcing review and purchasing decisions.
        </h1>
        <p className="text-lg text-brand-body leading-relaxed max-w-3xl mb-14">
          The knowledge base organizes recurring sourcing questions: quote comparison, sample-to-production consistency, category-specific review points, and the boundary between review work and formal certification.
        </p>

        <div className="space-y-10 mb-16">
          {groups.map((group) => (
            <section key={group.title} className="rounded-2xl border border-gray-200 p-6 md:p-8 shadow-sm">
              <div className="mb-6">
                <h2 className="text-2xl font-bold text-brand-dark mb-2">{group.title}</h2>
                <p className="text-brand-body leading-relaxed max-w-3xl">{group.description}</p>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
                {group.items.map((item) => (
                  <Link key={item.title} href={item.href} className="rounded-xl border border-gray-200 p-5 hover:border-brand-accent hover:shadow-md transition-all block">
                    <h3 className="text-lg font-bold text-brand-dark mb-2">{item.title}</h3>
                    <p className="text-sm text-brand-body leading-relaxed">{item.text}</p>
                  </Link>
                ))}
              </div>
            </section>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          <article className="rounded-xl border border-gray-200 p-7 shadow-sm bg-brand-light">
            <h2 className="text-2xl font-bold text-brand-dark mb-4">Before requesting a review</h2>
            <ul className="space-y-3 text-brand-body leading-relaxed">
              {intakeQuestions.map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="mt-2 h-2 w-2 rounded-full bg-brand-accent shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>

          <article className="rounded-xl bg-brand-dark p-7 text-white">
            <h2 className="text-2xl font-bold mb-3">Ready to organize a sourcing question?</h2>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Send the category, application, current sourcing stage, and main concern. The first step is to decide whether the request fits the current review scope.
            </p>
            <Link href="/request-assessment" className="inline-flex bg-brand-accent text-white font-semibold px-8 py-3.5 rounded-lg hover:bg-brand-accent/90 transition-colors text-sm">
              Request Assessment
            </Link>
          </article>
        </div>
      </section>
    </main>
  );
}
