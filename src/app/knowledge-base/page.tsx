const articles = [
  {
    title: "The Real Cost of the Lowest Motor Quote",
    text: "Why the lowest unit price may hide material, testing, documentation, or production-control assumptions.",
  },
  {
    title: "Why a Good Sample Does Not Guarantee Stable Mass Production",
    text: "How sample approval should connect to production checkpoints and pre-shipment evidence.",
  },
  {
    title: "Pump Motor Sourcing Risks and Verification Points",
    text: "Key checks around operating conditions, insulation, bearings, duty cycle, and sample-to-batch consistency.",
  },
  {
    title: "Fan and HVAC Motor Sourcing Risks",
    text: "Review points for noise, heat, vibration, balancing, lifetime assumptions, and batch consistency.",
  },
  {
    title: "What Chinamotor Verified Means and What It Does Not Mean",
    text: "A clear boundary between a sourcing review framework and formal certification or compliance approval.",
  },
];

export default function KnowledgeBasePage() {
  return (
    <main className="bg-white pt-28 pb-24">
      <section className="max-w-5xl mx-auto px-6">
        <p className="text-sm font-semibold text-brand-accent mb-4">Knowledge Base</p>
        <h1 className="text-4xl md:text-5xl font-bold text-brand-dark mb-6">
          Notes for motor sourcing review and purchasing decisions.
        </h1>
        <p className="text-lg text-brand-body leading-relaxed max-w-3xl mb-14">
          These articles organize recurring sourcing questions: quote comparison, sample-to-production consistency, category-specific review points, and the boundary between review work and formal certification.
        </p>

        <div className="space-y-5">
          {articles.map((item) => (
            <article key={item.title} className="rounded-xl border border-gray-200 p-6 shadow-sm">
              <h2 className="text-xl font-bold text-brand-dark mb-2">{item.title}</h2>
              <p className="text-brand-body leading-relaxed">{item.text}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
