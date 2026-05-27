const checkpoints = [
  "Application environment, voltage, frequency, load profile, and duty cycle",
  "Insulation class, temperature-rise expectation, and test method",
  "Bearing specification, shaft dimensions, enclosure protection, and frame compatibility",
  "Sample approval points that must remain unchanged during batch production",
  "Pre-shipment evidence that can still inform the purchasing decision",
];

export default function PumpMotorsPage() {
  return (
    <main className="bg-white pt-28 pb-24">
      <section className="max-w-5xl mx-auto px-6">
        <p className="text-sm font-semibold text-brand-accent mb-4">Pump Motors</p>
        <h1 className="text-4xl md:text-5xl font-bold text-brand-dark mb-6">
          Pump motor sourcing requires more than matching a catalog model.
        </h1>
        <p className="text-lg text-brand-body leading-relaxed max-w-3xl mb-14">
          Pump motors are a practical early focus because the application can usually be defined clearly and several common risks can be reviewed before production or shipment.
        </p>

        <div className="grid lg:grid-cols-2 gap-10">
          <article className="rounded-xl border border-gray-200 p-7 shadow-sm">
            <h2 className="text-2xl font-bold text-brand-dark mb-4">Common review points</h2>
            <ul className="space-y-3 text-brand-body leading-relaxed">
              {checkpoints.map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="mt-2 h-2 w-2 rounded-full bg-brand-accent shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>

          <article className="rounded-xl border border-gray-200 p-7 shadow-sm bg-brand-light">
            <h2 className="text-2xl font-bold text-brand-dark mb-4">Why this category fits the first stage</h2>
            <p className="text-brand-body leading-relaxed mb-4">
              Pump motor issues often trace back to requirements that were not fixed early enough: operating conditions, temperature rise, bearing assumptions, enclosure protection, and sample-to-production consistency.
            </p>
            <p className="text-brand-body leading-relaxed">
              A useful review does not replace engineering validation or formal certification. It organizes the purchasing evidence before the buyer commits to a larger order.
            </p>
          </article>
        </div>
      </section>
    </main>
  );
}
