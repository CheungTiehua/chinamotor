import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Verification Framework | chinamotor.org",
  description:
    "A structured review framework for supplier capability, documents, samples, production evidence, and sourcing scope limits.",
};

const scope = [
  "Supplier capability and process review",
  "Document and certification-claim review",
  "Sample evidence and consistency checkpoints",
  "Production-stage review points",
  "Pre-shipment evidence review",
];

const limits = [
  "It is not a public supplier ranking system.",
  "It is not a substitute for CE, UL, IEC, ISO, or other formal certification.",
  "It is not a replacement for destination-market compliance review.",
  "It is not a guarantee of outcome.",
];

export default function VerificationFrameworkPage() {
  return (
    <main className="bg-white pt-28 pb-24">
      <section className="max-w-5xl mx-auto px-6">
        <p className="text-sm font-semibold text-brand-accent mb-4">Verification Framework</p>
        <h1 className="text-4xl md:text-5xl font-bold text-brand-dark mb-6">
          A structured review framework for selected motor sourcing questions.
        </h1>
        <p className="text-lg text-brand-body leading-relaxed max-w-3xl mb-14">
          Chinamotor Verified is developed to organize the evidence that should be reviewed before a purchasing decision. It is not a public certificate lookup or supplier directory.
        </p>

        <div className="grid md:grid-cols-2 gap-8">
          <article className="rounded-xl border border-gray-200 p-7 shadow-sm">
            <h2 className="text-2xl font-bold text-brand-dark mb-4">Review scope</h2>
            <ul className="space-y-3 text-brand-body leading-relaxed">
              {scope.map((item) => (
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
      </section>
    </main>
  );
}
