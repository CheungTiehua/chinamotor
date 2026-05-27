const checkpoints = [
  "Operating environment, voltage, frequency, speed, airflow application, and duty cycle",
  "Noise expectation, vibration behavior, balancing method, and bearing selection",
  "Insulation class, temperature-rise performance, and lifetime assumptions",
  "Evidence that the approved sample and production batch follow the same process",
  "Pre-shipment checks for consistency before the motors leave the factory",
];

export default function FanHvacMotorsPage() {
  return (
    <main className="bg-white pt-28 pb-24">
      <section className="max-w-5xl mx-auto px-6">
        <p className="text-sm font-semibold text-brand-accent mb-4">Fan and HVAC Motors</p>
        <h1 className="text-4xl md:text-5xl font-bold text-brand-dark mb-6">
          Fan and HVAC motor risk often appears as noise, heat, or inconsistent batches.
        </h1>
        <p className="text-lg text-brand-body leading-relaxed max-w-3xl mb-14">
          This category is useful for early review because performance is closely tied to application context, repeatable production, and evidence collected before shipment.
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
            <h2 className="text-2xl font-bold text-brand-dark mb-4">Why batch consistency matters</h2>
            <p className="text-brand-body leading-relaxed mb-4">
              A single fan motor sample may not reveal acoustic, vibration, heat, or lifetime issues that appear across a production batch.
            </p>
            <p className="text-brand-body leading-relaxed">
              A practical review should define what evidence is needed before shipment, especially when the motor is part of a larger fan or HVAC system.
            </p>
          </article>
        </div>
      </section>
    </main>
  );
}
