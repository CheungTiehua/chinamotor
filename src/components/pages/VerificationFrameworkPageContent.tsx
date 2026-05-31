const content = {
  en: {
    eyebrow: "Verification Framework",
    title: "A structured review framework for selected motor sourcing questions.",
    intro:
      "Chinamotor Verified is developed to organize the evidence that should be reviewed before a purchasing decision. It is not a public certificate lookup or supplier directory.",
    scopeTitle: "Review scope",
    limitsTitle: "Scope limits",
    scope: [
      "Supplier capability and process review",
      "Document and certification-claim review",
      "Sample evidence and consistency checkpoints",
      "Production-stage review points",
      "Pre-shipment evidence review",
    ],
    limits: [
      "It is not a public supplier ranking system.",
      "It is not a substitute for CE, UL, IEC, ISO, or other formal certification.",
      "It is not a replacement for destination-market compliance review.",
      "It is not a guarantee of outcome.",
    ],
  },
  zh: {
    eyebrow: "审查框架",
    title: "面向选定电机采购问题的结构化审查框架。",
    intro:
      "Chinamotor Verified 用于组织采购决策前应被审查的证据。它不是公开证书查询系统，也不是供应商目录。",
    scopeTitle: "审查范围",
    limitsTitle: "范围限制",
    scope: [
      "供应商能力和工艺过程审查",
      "文件和认证声明审查",
      "样品证据和一致性检查点",
      "生产阶段审查点",
      "出货前证据审查",
    ],
    limits: [
      "它不是公开供应商排名系统。",
      "它不能替代 CE、UL、IEC、ISO 或其他正式认证。",
      "它不能替代目标市场合规审查。",
      "它不保证采购结果。",
    ],
  },
};

type Locale = keyof typeof content;

export default function VerificationFrameworkPageContent({ locale = "en" }: { locale?: Locale }) {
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

        <div className="grid md:grid-cols-2 gap-8">
          <article className="rounded-xl border border-gray-200 p-7 shadow-sm">
            <h2 className="text-2xl font-bold text-brand-dark mb-4">{t.scopeTitle}</h2>
            <ul className="space-y-3 text-brand-body leading-relaxed">
              {t.scope.map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="mt-2 h-2 w-2 rounded-full bg-brand-accent shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>

          <article className="rounded-xl border border-gray-200 p-7 shadow-sm bg-brand-light">
            <h2 className="text-2xl font-bold text-brand-dark mb-4">{t.limitsTitle}</h2>
            <ul className="space-y-3 text-brand-body leading-relaxed">
              {t.limits.map((item) => (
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
