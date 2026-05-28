import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Request Assessment | chinamotor.org",
  description:
    "Send basic motor sourcing information for an initial review of category scope, sourcing stage, and evidence needs.",
};

const requestedInfo = [
  "Company name and country or region",
  "Motor category and application",
  "Current sourcing stage: new search, supplier comparison, sample review, pilot order, or mass production",
  "Target market and any known compliance requirements",
  "Estimated annual volume or project quantity",
  "Main concern: price gap, supplier reliability, sample consistency, certification claim, production risk, or shipment evidence",
  "Existing documents, drawings, datasheets, or supplier quotations if available",
];

const nextSteps = [
  "We review whether the request fits the current category scope.",
  "If it fits, we identify the key sourcing questions and evidence needed.",
  "If it falls outside the current scope, we say so rather than forcing the project into the service.",
];

export default function RequestAssessmentPage() {
  return (
    <main className="bg-white pt-28 pb-24">
      <section className="max-w-5xl mx-auto px-6">
        <p className="text-sm font-semibold text-brand-accent mb-4">Request Assessment</p>
        <h1 className="text-4xl md:text-5xl font-bold text-brand-dark mb-6">
          Ask for a sourcing review before the next purchasing decision.
        </h1>
        <p className="text-lg text-brand-body leading-relaxed max-w-3xl mb-12">
          Send the basic project information first. The initial review is used to understand the motor category, application, sourcing stage, and whether the request fits the current review scope.
        </p>

        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          <article className="rounded-xl border border-gray-200 p-7 shadow-sm">
            <h2 className="text-2xl font-bold text-brand-dark mb-4">What to include</h2>
            <ul className="space-y-3 text-brand-body leading-relaxed">
              {requestedInfo.map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="mt-2 h-2 w-2 rounded-full bg-brand-accent shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>

          <article className="rounded-xl border border-gray-200 p-7 shadow-sm bg-brand-light">
            <h2 className="text-2xl font-bold text-brand-dark mb-4">What happens next</h2>
            <ul className="space-y-3 text-brand-body leading-relaxed mb-6">
              {nextSteps.map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="mt-2 h-2 w-2 rounded-full bg-brand-accent shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="text-sm text-gray-500 leading-relaxed">
              This is not a quotation, formal certification, legal opinion, or guarantee of outcome. It is an intake step for deciding whether a structured sourcing review is appropriate.
            </p>
          </article>
        </div>

        <div className="rounded-xl bg-brand-dark p-8 text-white">
          <h2 className="text-2xl font-bold mb-3">Send your request</h2>
          <p className="text-gray-300 mb-6 max-w-2xl">
            Use email for the first stage. A structured form can be added later once the assessment fields are stable.
          </p>
          <a href="mailto:contact@chinamotor.org?subject=Sourcing%20Assessment%20Request" className="inline-flex bg-brand-accent text-white font-semibold px-8 py-3.5 rounded-lg hover:bg-brand-accent/90 transition-colors text-sm">
            contact@chinamotor.org
          </a>
        </div>
      </section>
    </main>
  );
}
