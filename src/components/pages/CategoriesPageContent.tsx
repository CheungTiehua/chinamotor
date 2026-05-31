const content = {
  en: {
    eyebrow: "Motor Categories",
    title: "Selected categories, not a full motor catalog.",
    intro:
      "The site focuses on categories where sourcing risk can be described, checked, and bounded with a practical review process. Some motor types are deliberately left outside the first stage.",
    readNotes: "Read category notes",
    categories: [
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
    ],
  },
  zh: {
    eyebrow: "电机品类",
    title: "聚焦选定品类，而不是做完整电机目录。",
    intro:
      "本站聚焦那些可以通过实用审查流程描述、检查和边界化采购风险的品类。有些电机类型会有意留在第一阶段之外。",
    readNotes: "阅读品类说明",
    categories: [
      {
        name: "泵用电机",
        href: "/zh/categories/pump-motors",
        status: "重点品类",
        text: "应用清楚、需求稳定，且在温升、绝缘、轴承、工作制和批次一致性方面存在可审查风险。",
      },
      {
        name: "风机和 HVAC 电机",
        href: "/zh/categories/fan-hvac-motors",
        status: "重点品类",
        text: "适用于噪音、发热、轴承寿命、平衡、效率和可重复生产在出货前必须被确认的场景。",
      },
      {
        name: "工业电机",
        href: "#",
        status: "范围评估中",
        text: "这是较宽的品类，需要先收窄应用和审查范围，才能形成有效的审查框架。",
      },
      {
        name: "齿轮电机和 BLDC 电机",
        href: "#",
        status: "选择性审查",
        text: "部分应用适合审查，但控制器匹配、齿轮箱质量、噪音、热表现和服务预期必须先定义清楚。",
      },
    ],
  },
};

type Locale = keyof typeof content;

export default function CategoriesPageContent({ locale = "en" }: { locale?: Locale }) {
  const t = content[locale];

  return (
    <main className="bg-white pt-28 pb-24">
      <section className="max-w-5xl mx-auto px-6">
        <p className="text-sm font-semibold text-brand-accent mb-4">{t.eyebrow}</p>
        <h1 className="text-4xl md:text-5xl font-bold text-brand-dark mb-6">
          {t.title}
        </h1>
        <p className="text-lg text-brand-body leading-relaxed max-w-3xl mb-14">
          {t.intro}
        </p>

        <div className="grid md:grid-cols-2 gap-6">
          {t.categories.map((item) => (
            <article key={item.name} className="rounded-xl border border-gray-200 p-6 shadow-sm">
              <div className="flex items-start justify-between gap-4 mb-3">
                <h2 className="text-xl font-bold text-brand-dark">{item.name}</h2>
                <span className="text-xs font-semibold text-brand-accent bg-brand-accent/10 px-2 py-1 rounded-full">{item.status}</span>
              </div>
              <p className="text-brand-body leading-relaxed mb-5">{item.text}</p>
              {item.href !== "#" && (
                <a href={item.href} className="text-sm font-semibold text-brand-accent hover:underline">{t.readNotes}</a>
              )}
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
