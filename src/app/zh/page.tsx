import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "中国电机采购审查 | chinamotor.org",
  description: "面向海外采购者的中国电机采购知识库与采购审查服务。",
  robots: { index: false, follow: false },
};

const cards = [
  { title: "采购风险", href: "/zh/sourcing-risks", text: "梳理报价、样品、文件、生产和出货阶段中容易被忽略的采购风险。" },
  { title: "电机品类", href: "/zh/categories", text: "聚焦可被审查、可被边界化的选定电机品类，而不是做全品类目录。" },
  { title: "审查框架", href: "/zh/verification-framework", text: "说明审查什么、需要哪些证据，以及它不替代哪些正式流程。" },
  { title: "知识库", href: "/zh/knowledge-base", text: "把采购风险、品类审查、证据要求和边界说明组织成知识入口。" },
  { title: "评估入口", href: "/zh/request-assessment", text: "说明在请求采购审查前应准备哪些项目信息。" },
];

export default function ZhHomePage() {
  return (
    <main className="bg-white pt-28 pb-24">
      <section className="max-w-6xl mx-auto px-6">
        <p className="text-sm font-semibold text-brand-accent mb-4">中国电机采购审查</p>
        <h1 className="text-4xl md:text-5xl font-bold text-brand-dark mb-6">
          从中国采购电机，在下单前先把风险审清楚。
        </h1>
        <p className="text-lg text-brand-body leading-relaxed max-w-3xl mb-10">
          chinamotor.org 是面向海外采购者的电机采购知识库与采购审查入口，帮助采购者在供应商资料、样品一致性、生产证据和出货前风险方面做出更有依据的判断。
        </p>
        <div className="rounded-xl border border-amber-200 bg-amber-50 p-5 text-sm text-amber-900 leading-relaxed mb-14">
          说明：本中文版与英文站保持同一套内容结构和服务边界，但不放在英文站导航中，也不作为公开中文市场推广入口。
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-14">
          {cards.map((item) => (
            <Link key={item.title} href={item.href} className="rounded-xl border border-gray-200 p-6 shadow-sm hover:border-brand-accent hover:shadow-md transition-all block">
              <h2 className="text-xl font-bold text-brand-dark mb-3">{item.title}</h2>
              <p className="text-brand-body leading-relaxed">{item.text}</p>
            </Link>
          ))}
        </div>

        <div className="rounded-xl bg-brand-dark p-8 text-white">
          <h2 className="text-2xl font-bold mb-3">服务边界</h2>
          <p className="text-gray-300 leading-relaxed max-w-3xl mb-6">
            chinamotor.org 不是供应商目录、工厂广告站、B2B 撮合平台或正式认证机构。它是面向选定中国电机品类的采购知识库与审查服务入口。
          </p>
          <Link href="/zh/request-assessment" className="inline-flex bg-brand-accent text-white font-semibold px-8 py-3.5 rounded-lg hover:bg-brand-accent/90 transition-colors text-sm">
            请求采购审查
          </Link>
        </div>
      </section>
    </main>
  );
}
