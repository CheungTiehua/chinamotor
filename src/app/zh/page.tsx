import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "中文脚手架 | chinamotor.org",
  description: "chinamotor.org 中文内部镜像，仅供内部审阅和审批沟通使用。",
  robots: { index: false, follow: false },
};

const cards = [
  { title: "采购风险", href: "/sourcing-risks", text: "梳理报价、样品、文件、出货阶段中容易被忽略的采购风险。" },
  { title: "电机品类", href: "/categories", text: "聚焦可被审查、可被边界化的选定电机品类，而不是做全品类目录。" },
  { title: "审查框架", href: "/verification-framework", text: "解释 Chinamotor Verified 是什么、审查什么，以及不替代什么。" },
  { title: "知识库", href: "/knowledge-base", text: "把采购风险、品类审查、证据要求和边界说明组织成知识入口。" },
  { title: "评估入口", href: "/request-assessment", text: "说明客户或内部人员在请求采购审查前应准备哪些信息。" },
];

export default function ZhHomePage() {
  return (
    <main className="bg-white pt-28 pb-24">
      <section className="max-w-6xl mx-auto px-6">
        <p className="text-sm font-semibold text-brand-accent mb-4">中文内部脚手架</p>
        <h1 className="text-4xl md:text-5xl font-bold text-brand-dark mb-6">
          chinamotor.org 中文镜像说明站
        </h1>
        <p className="text-lg text-brand-body leading-relaxed max-w-3xl mb-10">
          这是 chinamotor.org 的中文镜像说明版，用于你自己理解、文案审阅和必要的审批沟通。它不是公开中文前台，也不作为中文市场推广站。
        </p>
        <div className="rounded-xl border border-amber-200 bg-amber-50 p-5 text-sm text-amber-900 leading-relaxed mb-14">
          说明：英文主站面向海外采购者；本中文站用于解释同一套服务逻辑、页面结构和文案意图。后续英文内容更新时，中文脚手架也应同步更新。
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
          <h2 className="text-2xl font-bold mb-3">当前定位</h2>
          <p className="text-gray-300 leading-relaxed max-w-3xl">
            chinamotor.org 不是供应商目录、工厂广告站、B2B 撮合平台或正式认证机构。它是面向选定中国电机品类的采购知识库与审查服务入口，帮助采购者在报价、样品、文件、生产和出货节点前整理证据和风险边界。
          </p>
        </div>
      </section>
    </main>
  );
}
