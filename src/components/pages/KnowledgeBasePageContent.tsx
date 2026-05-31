import Link from "next/link";

const content = {
  en: {
    eyebrow: "Knowledge Base",
    title: "Notes for motor sourcing review and purchasing decisions.",
    intro:
      "The knowledge base organizes recurring sourcing questions: quote comparison, sample-to-production consistency, category-specific review points, and the boundary between review work and formal certification.",
    beforeTitle: "Before requesting a review",
    ctaTitle: "Ready to organize a sourcing question?",
    ctaText:
      "Send the category, application, current sourcing stage, and main concern. The first step is to decide whether the request fits the current review scope.",
    ctaButton: "Request Assessment",
    ctaHref: "/request-assessment",
    groups: [
      {
        title: "Sourcing risk fundamentals",
        description: "Start here when the main question is whether a quote, sample, document, or shipment-stage decision needs further review.",
        items: [
          { title: "Sourcing Risks", href: "/sourcing-risks", text: "Low quotes, sample-to-batch drift, certification-claim context, and why shipment can be too late for discovery." },
          { title: "The Real Cost of the Lowest Motor Quote", href: "/sourcing-risks", text: "Why the lowest unit price may hide material, testing, documentation, or production-control assumptions." },
          { title: "Sample-to-Production Consistency", href: "/sourcing-risks", text: "How sample approval should connect to production checkpoints and pre-shipment evidence." },
        ],
      },
      {
        title: "Category review notes",
        description: "Use these pages when the motor category is already known and the sourcing question needs practical review points.",
        items: [
          { title: "Motor Categories", href: "/categories", text: "Why the site focuses on selected categories rather than a full motor catalog." },
          { title: "Pump Motor Sourcing", href: "/categories/pump-motors", text: "Application requirements, insulation, bearings, sample consistency, and pre-shipment evidence for pump motors." },
          { title: "Fan and HVAC Motor Sourcing", href: "/categories/fan-hvac-motors", text: "Noise, vibration, heat, bearings, balancing, batch consistency, and shipment-stage evidence." },
        ],
      },
      {
        title: "Framework and engagement boundaries",
        description: "Use these pages to understand what a structured sourcing review can and cannot do.",
        items: [
          { title: "Verification Framework", href: "/verification-framework", text: "Supplier capability, document review, sample evidence, production-stage checkpoints, and scope limits." },
          { title: "Request Assessment", href: "/request-assessment", text: "What project information to send before deciding whether a sourcing review fits the current scope." },
        ],
      },
    ],
    intakeQuestions: [
      "What motor category and application are involved?",
      "Which stage is the purchase in: search, quote comparison, sample review, pilot order, or batch production?",
      "What is the main uncertainty: price, supplier claims, sample consistency, certification claim, or shipment evidence?",
      "Which documents, drawings, datasheets, or quotations are already available?",
    ],
  },
  zh: {
    eyebrow: "知识库",
    title: "用于电机采购审查和购买决策的说明。",
    intro:
      "知识库组织反复出现的采购问题：报价比较、样品到量产一致性、品类审查点，以及审查工作和正式认证之间的边界。",
    beforeTitle: "请求审查前",
    ctaTitle: "准备整理一个采购问题？",
    ctaText:
      "请发送品类、应用、当前采购阶段和主要担忧。第一步是判断该请求是否符合当前审查范围。",
    ctaButton: "请求评估",
    ctaHref: "/zh/request-assessment",
    groups: [
      {
        title: "采购风险基础",
        description: "当主要问题是报价、样品、文件或出货决策是否需要进一步审查时，从这里开始。",
        items: [
          { title: "采购风险", href: "/zh/sourcing-risks", text: "低报价、样品到批次偏差、认证声明语境，以及为什么等到出货才发现问题往往太晚。" },
          { title: "最低电机报价的真实成本", href: "/zh/sourcing-risks", text: "为什么最低单价可能隐藏材料、测试、文件或生产控制假设。" },
          { title: "样品到量产一致性", href: "/zh/sourcing-risks", text: "样品批准应如何连接生产检查点和出货前证据。" },
        ],
      },
      {
        title: "品类审查说明",
        description: "当电机品类已经明确，采购问题需要具体审查点时使用这些页面。",
        items: [
          { title: "电机品类", href: "/zh/categories", text: "为什么本站聚焦选定品类，而不是做完整电机目录。" },
          { title: "泵用电机采购", href: "/zh/categories/pump-motors", text: "泵用电机的应用要求、绝缘、轴承、样品一致性和出货前证据。" },
          { title: "风机和 HVAC 电机采购", href: "/zh/categories/fan-hvac-motors", text: "噪音、振动、发热、轴承、平衡、批次一致性和出货阶段证据。" },
        ],
      },
      {
        title: "框架与服务边界",
        description: "用于理解结构化采购审查能做什么、不能做什么。",
        items: [
          { title: "审查框架", href: "/zh/verification-framework", text: "供应商能力、文件审查、样品证据、生产阶段检查点和范围限制。" },
          { title: "请求评估", href: "/zh/request-assessment", text: "在判断采购审查是否适合当前范围前，应先发送哪些项目信息。" },
        ],
      },
    ],
    intakeQuestions: [
      "涉及哪个电机品类和应用？",
      "采购处于哪个阶段：搜索、报价比较、样品审查、小批试产还是批量生产？",
      "主要不确定点是什么：价格、供应商声明、样品一致性、认证声明还是出货证据？",
      "已经有哪些文件、图纸、数据表或报价？",
    ],
  },
};

type Locale = keyof typeof content;

export default function KnowledgeBasePageContent({ locale = "en" }: { locale?: Locale }) {
  const t = content[locale];

  return (
    <main className="bg-white pt-28 pb-24">
      <section className="max-w-6xl mx-auto px-6">
        <p className="text-sm font-semibold text-brand-accent mb-4">{t.eyebrow}</p>
        <h1 className="text-4xl md:text-5xl font-bold text-brand-dark mb-6">{t.title}</h1>
        <p className="text-lg text-brand-body leading-relaxed max-w-3xl mb-14">{t.intro}</p>

        <div className="space-y-10 mb-16">
          {t.groups.map((group) => (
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
            <h2 className="text-2xl font-bold text-brand-dark mb-4">{t.beforeTitle}</h2>
            <ul className="space-y-3 text-brand-body leading-relaxed">
              {t.intakeQuestions.map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="mt-2 h-2 w-2 rounded-full bg-brand-accent shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>

          <article className="rounded-xl bg-brand-dark p-7 text-white">
            <h2 className="text-2xl font-bold mb-3">{t.ctaTitle}</h2>
            <p className="text-gray-300 mb-6 leading-relaxed">{t.ctaText}</p>
            <Link href={t.ctaHref} className="inline-flex bg-brand-accent text-white font-semibold px-8 py-3.5 rounded-lg hover:bg-brand-accent/90 transition-colors text-sm">
              {t.ctaButton}
            </Link>
          </article>
        </div>
      </section>
    </main>
  );
}
