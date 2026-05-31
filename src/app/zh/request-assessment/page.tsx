import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "请求评估 | chinamotor.org",
  description: "发送基础电机采购信息，用于初步判断品类范围、采购阶段和证据需求。",
  robots: { index: false, follow: false },
};

const requestedInfo = [
  "公司名称和所在国家或地区",
  "电机品类和应用场景",
  "当前采购阶段：新供应商搜索、供应商比较、样品审查、小批试产或批量生产",
  "目标市场和已知合规要求",
  "预计年采购量或项目数量",
  "主要担忧：价格差异、供应商可靠性、样品一致性、认证声明、生产风险或出货证据",
  "已有文件、图纸、数据表或供应商报价，如有",
];

const nextSteps = [
  "我们先判断该请求是否符合当前品类范围。",
  "如果符合，我们会识别关键采购问题和需要补充的证据。",
  "如果超出当前范围，我们会说明原因，而不是强行把项目纳入服务。",
];

export default function ZhRequestAssessmentPage() {
  return (
    <main className="bg-white pt-28 pb-24">
      <section className="max-w-5xl mx-auto px-6">
        <p className="text-sm font-semibold text-brand-accent mb-4">请求评估</p>
        <h1 className="text-4xl md:text-5xl font-bold text-brand-dark mb-6">
          在下一次采购决策前，请先请求采购审查。
        </h1>
        <p className="text-lg text-brand-body leading-relaxed max-w-3xl mb-12">
          请先发送基础项目信息。初步审查用于了解电机品类、应用、采购阶段，以及该请求是否符合当前审查范围。
        </p>

        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          <article className="rounded-xl border border-gray-200 p-7 shadow-sm">
            <h2 className="text-2xl font-bold text-brand-dark mb-4">需要包含什么</h2>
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
            <h2 className="text-2xl font-bold text-brand-dark mb-4">接下来会发生什么</h2>
            <ul className="space-y-3 text-brand-body leading-relaxed mb-6">
              {nextSteps.map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="mt-2 h-2 w-2 rounded-full bg-brand-accent shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="text-sm text-gray-500 leading-relaxed">
              这不是报价、正式认证、法律意见或结果担保。它是用于判断结构化采购审查是否适合当前项目的前置步骤。
            </p>
          </article>
        </div>

        <div className="rounded-xl bg-brand-dark p-8 text-white">
          <h2 className="text-2xl font-bold mb-3">发送你的请求</h2>
          <p className="text-gray-300 mb-6 max-w-2xl">
            第一阶段请使用邮件。等评估字段稳定后，可以再加入结构化表单。
          </p>
          <a href="mailto:contact@chinamotor.org?subject=Sourcing%20Assessment%20Request" className="inline-flex bg-brand-accent text-white font-semibold px-8 py-3.5 rounded-lg hover:bg-brand-accent/90 transition-colors text-sm">
            contact@chinamotor.org
          </a>
        </div>
      </section>
    </main>
  );
}
