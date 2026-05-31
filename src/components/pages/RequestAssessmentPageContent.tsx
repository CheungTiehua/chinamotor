const content = {
  en: {
    eyebrow: "Request Assessment",
    title: "Ask for a sourcing review before the next purchasing decision.",
    intro:
      "Send the basic project information first. The initial review is used to understand the motor category, application, sourcing stage, and whether the request fits the current review scope.",
    includeTitle: "What to include",
    nextTitle: "What happens next",
    disclaimer:
      "This is not a quotation, formal certification, legal opinion, or guarantee of outcome. It is an intake step for deciding whether a structured sourcing review is appropriate.",
    sendTitle: "Send your request",
    sendText:
      "Use email for the first stage. A structured form can be added later once the assessment fields are stable.",
    requestedInfo: [
      "Company name and country or region",
      "Motor category and application",
      "Current sourcing stage: new search, supplier comparison, sample review, pilot order, or mass production",
      "Target market and any known compliance requirements",
      "Estimated annual volume or project quantity",
      "Main concern: price gap, supplier reliability, sample consistency, certification claim, production risk, or shipment evidence",
      "Existing documents, drawings, datasheets, or supplier quotations if available",
    ],
    nextSteps: [
      "We review whether the request fits the current category scope.",
      "If it fits, we identify the key sourcing questions and evidence needed.",
      "If it falls outside the current scope, we say so rather than forcing the project into the service.",
    ],
  },
  zh: {
    eyebrow: "请求评估",
    title: "在下一次采购决策前，请先请求采购审查。",
    intro:
      "请先发送基础项目信息。初步审查用于了解电机品类、应用、采购阶段，以及该请求是否符合当前审查范围。",
    includeTitle: "需要包含什么",
    nextTitle: "接下来会发生什么",
    disclaimer:
      "这不是报价、正式认证、法律意见或结果担保。它是用于判断结构化采购审查是否适合当前项目的前置步骤。",
    sendTitle: "发送你的请求",
    sendText:
      "第一阶段请使用邮件。等评估字段稳定后，可以再加入结构化表单。",
    requestedInfo: [
      "公司名称和所在国家或地区",
      "电机品类和应用场景",
      "当前采购阶段：新供应商搜索、供应商比较、样品审查、小批试产或批量生产",
      "目标市场和已知合规要求",
      "预计年采购量或项目数量",
      "主要担忧：价格差异、供应商可靠性、样品一致性、认证声明、生产风险或出货证据",
      "已有文件、图纸、数据表或供应商报价，如有",
    ],
    nextSteps: [
      "我们先判断该请求是否符合当前品类范围。",
      "如果符合，我们会识别关键采购问题和需要补充的证据。",
      "如果超出当前范围，我们会说明原因，而不是强行把项目纳入服务。",
    ],
  },
};

type Locale = keyof typeof content;

export default function RequestAssessmentPageContent({ locale = "en" }: { locale?: Locale }) {
  const t = content[locale];

  return (
    <main className="bg-white pt-28 pb-24">
      <section className="max-w-5xl mx-auto px-6">
        <p className="text-sm font-semibold text-brand-accent mb-4">{t.eyebrow}</p>
        <h1 className="text-4xl md:text-5xl font-bold text-brand-dark mb-6">
          {t.title}
        </h1>
        <p className="text-lg text-brand-body leading-relaxed max-w-3xl mb-12">
          {t.intro}
        </p>

        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          <article className="rounded-xl border border-gray-200 p-7 shadow-sm">
            <h2 className="text-2xl font-bold text-brand-dark mb-4">{t.includeTitle}</h2>
            <ul className="space-y-3 text-brand-body leading-relaxed">
              {t.requestedInfo.map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="mt-2 h-2 w-2 rounded-full bg-brand-accent shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>

          <article className="rounded-xl border border-gray-200 p-7 shadow-sm bg-brand-light">
            <h2 className="text-2xl font-bold text-brand-dark mb-4">{t.nextTitle}</h2>
            <ul className="space-y-3 text-brand-body leading-relaxed mb-6">
              {t.nextSteps.map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="mt-2 h-2 w-2 rounded-full bg-brand-accent shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="text-sm text-gray-500 leading-relaxed">
              {t.disclaimer}
            </p>
          </article>
        </div>

        <div className="rounded-xl bg-brand-dark p-8 text-white">
          <h2 className="text-2xl font-bold mb-3">{t.sendTitle}</h2>
          <p className="text-gray-300 mb-6 max-w-2xl">
            {t.sendText}
          </p>
          <a href="mailto:contact@chinamotor.org?subject=Sourcing%20Assessment%20Request" className="inline-flex bg-brand-accent text-white font-semibold px-8 py-3.5 rounded-lg hover:bg-brand-accent/90 transition-colors text-sm">
            contact@chinamotor.org
          </a>
        </div>
      </section>
    </main>
  );
}
