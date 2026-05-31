import Link from "next/link";

const content = {
  en: {
    eyebrow: "Sourcing Risks",
    title: "Motor sourcing risks usually appear before the shipment, not after it.",
    intro:
      "The purpose of this section is to organize the risks that should be reviewed before deposits, production release, or shipment decisions are made.",
    timingTitle: "When review work is most useful",
    questionsTitle: "Useful review questions",
    notReplaceTitle: "What this page does not replace",
    notReplaceText1:
      "Risk review is not a substitute for formal product certification, destination-market compliance review, contract review, insurance, or final engineering validation.",
    notReplaceText2:
      "It is a practical way to organize purchasing evidence before the next commercial or production decision is made.",
    ctaTitle: "Need to organize a sourcing risk question?",
    ctaText:
      "Send the category, application, sourcing stage, supplier documents, and the main uncertainty. The first step is to decide whether the question fits the current review scope.",
    ctaButton: "Request Assessment",
    ctaHref: "/request-assessment",
    riskGroups: [
      {
        title: "Quote-stage risks",
        description: "A low price is not a problem by itself. The problem is comparing prices without knowing which assumptions each supplier used.",
        items: ["Material grade, winding material, bearing selection, and lamination quality", "Efficiency, temperature-rise, insulation, and duty-cycle assumptions", "Testing method, acceptance criteria, and included documentation", "Packing, warranty handling, spare parts, and shipment responsibility"],
      },
      {
        title: "Sample-stage risks",
        description: "A good sample should start the review, not end it. The sample must be connected to production controls.",
        items: ["Selected components used for the sample but not fixed for production", "Different test discipline between sample preparation and batch production", "Unclear approval record for drawings, nameplate data, and performance claims", "No agreed rule for component or sub-supplier substitution"],
      },
      {
        title: "Document-stage risks",
        description: "Certificates and test reports need context. A document may exist but still not answer the purchasing question.",
        items: ["Document does not match the exact model, batch, application, or destination market", "Certification claim is broader than the actual product coverage", "Test report is outdated, incomplete, or based on different assumptions", "Supplier statement is accepted without checking supporting evidence"],
      },
      {
        title: "Shipment-stage risks",
        description: "After shipment, the buyer has fewer practical options. Useful evidence should be reviewed before release.",
        items: ["Batch units differ from the approved sample", "Nameplate, packing, documents, and photos do not match the agreed requirement", "Inspection evidence is too general to support a decision", "Problems are discovered only after goods arrive or enter assembly"],
      },
    ],
    timing: [
      { stage: "Before supplier comparison", focus: "Fix the application requirement, target market, expected documents, and important performance assumptions." },
      { stage: "Before deposit or tooling", focus: "Review supplier claims, quotation assumptions, sample plan, substitution rules, and available evidence." },
      { stage: "Before mass production", focus: "Define what must remain unchanged from the approved sample to the production batch." },
      { stage: "Before shipment release", focus: "Review batch evidence while release, hold, rework, or further questions are still possible." },
    ],
    reviewQuestions: ["What exact application is the motor expected to serve?", "Which assumptions are fixed and which are still open?", "Does the supplier evidence match the exact product and batch?", "What changed between quotation, sample, production, and shipment?", "Which risks can still be reviewed before the next decision?"],
  },
  zh: {
    eyebrow: "采购风险",
    title: "电机采购风险通常在出货前就已经形成，而不是到货后才出现。",
    intro:
      "本页用于整理在支付定金、放行生产或决定出货前应被审查的风险。",
    timingTitle: "什么时候审查最有价值",
    questionsTitle: "有用的审查问题",
    notReplaceTitle: "本页不能替代什么",
    notReplaceText1:
      "风险审查不能替代正式产品认证、目标市场合规审查、合同审查、保险或最终工程验证。",
    notReplaceText2:
      "它的作用是在下一个商业或生产决策前，把采购证据组织清楚。",
    ctaTitle: "需要整理一个采购风险问题？",
    ctaText:
      "请发送品类、应用、采购阶段、供应商文件和主要不确定点。第一步是判断该问题是否符合当前审查范围。",
    ctaButton: "请求采购审查",
    ctaHref: "/zh/request-assessment",
    riskGroups: [
      {
        title: "报价阶段风险",
        description: "低价本身不是问题。真正的问题是采购者在不知道各供应商报价假设的情况下比较价格。",
        items: ["材料等级、绕组材料、轴承选择和矽钢片质量", "效率、温升、绝缘等级和工作制假设", "测试方法、验收标准和文件范围", "包装、质保处理、备件和运输责任"],
      },
      {
        title: "样品阶段风险",
        description: "好样品应该是审查的开始，而不是结束。样品必须和量产控制连接起来。",
        items: ["样品使用了优选零部件，但量产没有锁定", "样品准备和批量生产的测试纪律不同", "图纸、铭牌数据和性能声明没有清楚的批准记录", "没有约定零部件或二级供应商替换规则"],
      },
      {
        title: "文件阶段风险",
        description: "证书和测试报告需要结合上下文判断。文件存在，不代表已经回答采购问题。",
        items: ["文件不对应准确型号、批次、应用或目标市场", "认证声明大于实际产品覆盖范围", "测试报告过期、不完整或基于不同假设", "只接受供应商说法，没有检查支撑证据"],
      },
      {
        title: "出货阶段风险",
        description: "货物发出后，买方可选择的实际处理空间变小。有效证据应在放行前审查。",
        items: ["批量产品与确认样品不一致", "铭牌、包装、文件和照片与约定要求不匹配", "检验证据过于笼统，无法支持决策", "问题到货后或进入装配后才暴露"],
      },
    ],
    timing: [
      { stage: "供应商比较前", focus: "固定应用要求、目标市场、预期文件和关键性能假设。" },
      { stage: "支付定金或开模前", focus: "审查供应商声明、报价假设、样品计划、替换规则和现有证据。" },
      { stage: "量产前", focus: "定义从确认样品到批量生产必须保持不变的内容。" },
      { stage: "出货放行前", focus: "在仍可选择放行、暂停、返工或追问时审查批次证据。" },
    ],
    reviewQuestions: ["电机服务于哪个准确应用？", "哪些假设已经固定，哪些仍然开放？", "供应商证据是否对应准确产品和批次？", "报价、样品、生产和出货之间发生了哪些变化？", "在下一个决策节点前，还有哪些风险可以审查？"],
  },
};

type Locale = keyof typeof content;

export default function SourcingRisksPageContent({ locale = "en" }: { locale?: Locale }) {
  const t = content[locale];

  return (
    <main className="bg-white pt-28 pb-24">
      <section className="max-w-6xl mx-auto px-6">
        <p className="text-sm font-semibold text-brand-accent mb-4">{t.eyebrow}</p>
        <h1 className="text-4xl md:text-5xl font-bold text-brand-dark mb-6">{t.title}</h1>
        <p className="text-lg text-brand-body leading-relaxed max-w-3xl mb-14">{t.intro}</p>

        <div className="grid md:grid-cols-2 gap-6 mb-16">
          {t.riskGroups.map((group) => (
            <article key={group.title} className="rounded-xl border border-gray-200 p-6 shadow-sm">
              <h2 className="text-xl font-bold text-brand-dark mb-3">{group.title}</h2>
              <p className="text-brand-body leading-relaxed mb-5">{group.description}</p>
              <ul className="space-y-3 text-brand-body leading-relaxed">
                {group.items.map((item) => <li key={item} className="flex gap-3"><span className="mt-2 h-2 w-2 rounded-full bg-brand-accent shrink-0" /><span>{item}</span></li>)}
              </ul>
            </article>
          ))}
        </div>

        <div className="mb-16">
          <h2 className="text-2xl font-bold text-brand-dark mb-6">{t.timingTitle}</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {t.timing.map((item) => <article key={item.stage} className="rounded-xl border border-gray-200 bg-brand-light p-5"><h3 className="text-lg font-bold text-brand-dark mb-3">{item.stage}</h3><p className="text-sm text-brand-body leading-relaxed">{item.focus}</p></article>)}
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          <article className="rounded-xl border border-gray-200 p-7 shadow-sm">
            <h2 className="text-2xl font-bold text-brand-dark mb-4">{t.questionsTitle}</h2>
            <ul className="space-y-3 text-brand-body leading-relaxed">
              {t.reviewQuestions.map((item) => <li key={item} className="flex gap-3"><span className="mt-2 h-2 w-2 rounded-full bg-brand-accent shrink-0" /><span>{item}</span></li>)}
            </ul>
          </article>
          <article className="rounded-xl border border-gray-200 p-7 shadow-sm bg-brand-light">
            <h2 className="text-2xl font-bold text-brand-dark mb-4">{t.notReplaceTitle}</h2>
            <p className="text-brand-body leading-relaxed mb-4">{t.notReplaceText1}</p>
            <p className="text-brand-body leading-relaxed">{t.notReplaceText2}</p>
          </article>
        </div>

        <div className="rounded-xl bg-brand-dark p-8 text-white">
          <h2 className="text-2xl font-bold mb-3">{t.ctaTitle}</h2>
          <p className="text-gray-300 mb-6 max-w-2xl">{t.ctaText}</p>
          <Link href={t.ctaHref} className="inline-flex bg-brand-accent text-white font-semibold px-8 py-3.5 rounded-lg hover:bg-brand-accent/90 transition-colors text-sm">{t.ctaButton}</Link>
        </div>
      </section>
    </main>
  );
}
