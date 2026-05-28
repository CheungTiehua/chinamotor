import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Motor Categories | chinamotor.org",
  description:
    "Selected China motor categories for sourcing review, including pump motors and fan or HVAC motors.",
};

const categories = [
  {
    name: "Pump Motors",
    href: "/categories/pump-motors",
    status: "Primary focus",
    text: "Clear applications, stable demand, and reviewable risks around heat, insulation, bearings, duty cycle, and batch consistency.",
  },
  {
    name: "Fan and HVAC Motors",
    href: "/categories/fan-hvac-motors",
    status: "Primary focus",
    text: "Relevant where noise, heat, bearing life, balancing, efficiency, and repeatable production matter before shipment.",
  },
  {
    name: "Industrial Motors",
    href: "#",
    status: "Under review",
    text: "A broad category that requires careful scope definition before a useful review framework can be applied.",
  },
  {
    name: "Gear Motors and BLDC Motors",
    href: "#",
    status: "Selective review",
    text: "Useful in some applications, but controller matching, gearbox quality, noise, thermal behavior, and service expectations must be scoped first.",
  },
];

export default function CategoriesPage() {
  return (
    <main className="bg-white pt-28 pb-24">
      <section className="max-w-5xl mx-auto px-6">
        <p className="text-sm font-semibold text-brand-accent mb-4">Motor Categories</p>
        <h1 className="text-4xl md:text-5xl font-bold text-brand-dark mb-6">
          Selected categories, not a full motor catalog.
        </h1>
        <p className="text-lg text-brand-body leading-relaxed max-w-3xl mb-14">
          The site focuses on categories where sourcing risk can be described, checked, and bounded with a practical review process. Some motor types are deliberately left outside the first stage.
        </p>

        <div className="grid md:grid-cols-2 gap-6">
          {categories.map((item) => (
            <article key={item.name} className="rounded-xl border border-gray-200 p-6 shadow-sm">
              <div className="flex items-start justify-between gap-4 mb-3">
                <h2 className="text-xl font-bold text-brand-dark">{item.name}</h2>
                <span className="text-xs font-semibold text-brand-accent bg-brand-accent/10 px-2 py-1 rounded-full">{item.status}</span>
              </div>
              <p className="text-brand-body leading-relaxed mb-5">{item.text}</p>
              {item.href !== "#" && (
                <a href={item.href} className="text-sm font-semibold text-brand-accent hover:underline">Read category notes</a>
              )}
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
