import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "电机品类 | chinamotor.org",
  description: "用于采购审查的选定中国电机品类，包括泵用电机、风机和 HVAC 电机。",
  robots: { index: false, follow: false },
};

const categories = [
  { name: "泵用电机", href: "/zh/categories/pump-motors", status: "重点品类", text: "应用清楚、需求稳定，且在温升、绝缘、轴承、工作制和批次一致性方面存在可审查风险。" },
  { name: "风机和 HVAC 电机", href: "/zh/categories/fan-hvac-motors", status: "重点品类", text: "适用于噪音、发热、轴承寿命、平衡、效率和可重复生产在出货前必须被确认的场景。" },
  { name: "工业电机", href: "#", status: "范围评估中", text: "这是较宽的品类，需要先收窄应用和审查范围，才能形成有效的审查框架。" },
  { name: "齿轮电机和 BLDC 电机", href: "#", status: "选择性审查", text: "部分应用适合审查，但控制器匹配、齿轮箱质量、噪音、热表现和服务预期必须先定义清楚。" },
];

export default function ZhCategoriesPage() {
  return (
    <main className="bg-white pt-28 pb-24">
      <section className="max-w-5xl mx-auto px-6">
        <p className="text-sm font-semibold text-brand-accent mb-4">电机品类</p>
        <h1 className="text-4xl md:text-5xl font-bold text-brand-dark mb-6">聚焦选定品类，而不是做完整电机目录。</h1>
        <p className="text-lg text-brand-body leading-relaxed max-w-3xl mb-14">本站聚焦那些可以通过实用审查流程描述、检查和边界化采购风险的品类。有些电机类型会有意留在第一阶段之外。</p>

        <div className="grid md:grid-cols-2 gap-6">
          {categories.map((item) => (
            <article key={item.name} className="rounded-xl border border-gray-200 p-6 shadow-sm">
              <div className="flex items-start justify-between gap-4 mb-3">
                <h2 className="text-xl font-bold text-brand-dark">{item.name}</h2>
                <span className="text-xs font-semibold text-brand-accent bg-brand-accent/10 px-2 py-1 rounded-full">{item.status}</span>
              </div>
              <p className="text-brand-body leading-relaxed mb-5">{item.text}</p>
              {item.href !== "#" && <a href={item.href} className="text-sm font-semibold text-brand-accent hover:underline">阅读品类说明</a>}
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
