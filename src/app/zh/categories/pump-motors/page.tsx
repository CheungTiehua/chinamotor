import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "泵用电机采购 | chinamotor.org",
  description: "泵用电机采购审查要点，包括应用要求、绝缘、轴承、样品一致性和出货前证据。",
  robots: { index: false, follow: false },
};

const useCases = ["水泵和循环泵", "农业和灌溉泵系统", "工业泵组件", "需要稳定重复订单的 OEM 泵类应用"];

const commonRisks = [
  { title: "运行条件不清楚", text: "如果负载曲线、环境温度、工作制、电压、频率或泵曲线假设没有提前定义，数据表上看起来合适的电机也可能不适用。" },
  { title: "发热和绝缘不匹配", text: "温升、绝缘等级、防护结构、冷却条件和预期寿命应一起审查，而不是孤立看目录声明。" },
  { title: "轴承和轴伸假设", text: "轴承选择、轴尺寸、安装方式、机座兼容性、轴向或径向载荷假设和密封要求，都可能在装配后造成问题。" },
  { title: "样品到批次偏差", text: "确认样品不能证明批量产品一定使用相同材料、绕组细节、轴承等级、测试方法或工艺纪律。" },
];

const parameterGroups = [
  { title: "应用数据", items: ["泵类型和工作制", "负载曲线和启动条件", "环境温度和工作环境", "电压、频率、相数和转速"] },
  { title: "电机构造", items: ["绝缘等级和温升目标", "轴承规格和预期寿命", "轴、机座、安装和外壳细节", "冷却方式和防护等级"] },
  { title: "出货前证据", items: ["样品批准记录", "批次一致性证据", "最终检验或测试摘要", "照片、铭牌数据、包装和文件匹配"] },
];

const reviewScope = ["在供应商比较前明确应用要求", "根据图纸、数据表、样品和文件审查供应商声明", "定义从确认样品到批量生产必须保持一致的内容", "识别出货放行前应审查的证据"];
const limits = ["不替代正式产品认证。", "不替代目标市场合规审查。", "不验证买方完整泵系统设计。", "不保证商业或技术结果。"];

export default function ZhPumpMotorsPage() {
  return (
    <main className="bg-white pt-28 pb-24">
      <section className="max-w-6xl mx-auto px-6">
        <p className="text-sm font-semibold text-brand-accent mb-4">泵用电机</p>
        <h1 className="text-4xl md:text-5xl font-bold text-brand-dark mb-6">泵用电机采购不只是匹配一个目录型号。</h1>
        <p className="text-lg text-brand-body leading-relaxed max-w-3xl mb-12">泵用电机是较适合作为早期重点的品类，因为应用通常可以清楚定义，且若干反复出现的风险可以在生产或出货前审查。</p>

        <div className="grid lg:grid-cols-4 gap-4 mb-14">
          {useCases.map((item) => <div key={item} className="rounded-xl border border-gray-200 bg-brand-light p-5 text-sm font-medium text-brand-dark">{item}</div>)}
        </div>

        <div className="mb-16">
          <h2 className="text-2xl font-bold text-brand-dark mb-6">常见采购风险</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {commonRisks.map((risk) => <article key={risk.title} className="rounded-xl border border-gray-200 p-6 shadow-sm"><h3 className="text-lg font-bold text-brand-dark mb-3">{risk.title}</h3><p className="text-brand-body leading-relaxed">{risk.text}</p></article>)}
          </div>
        </div>

        <div className="mb-16">
          <h2 className="text-2xl font-bold text-brand-dark mb-6">应尽早固定的参数</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {parameterGroups.map((group) => (
              <article key={group.title} className="rounded-xl border border-gray-200 p-6 shadow-sm">
                <h3 className="text-lg font-bold text-brand-dark mb-4">{group.title}</h3>
                <ul className="space-y-3 text-brand-body leading-relaxed">
                  {group.items.map((item) => <li key={item} className="flex gap-3"><span className="mt-2 h-2 w-2 rounded-full bg-brand-accent shrink-0" /><span>{item}</span></li>)}
                </ul>
              </article>
            ))}
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          <article className="rounded-xl border border-gray-200 p-7 shadow-sm">
            <h2 className="text-2xl font-bold text-brand-dark mb-4">样品到量产审查</h2>
            <p className="text-brand-body leading-relaxed mb-4">泵用电机样品可能通过基本检查，但量产批次随后改变材料、绕组细节、轴承等级、浸漆、测试纪律或二级供应商输入。</p>
            <p className="text-brand-body leading-relaxed">有用的问题不只是样品是否能工作，而是当供应商从样品准备进入可重复批量生产时，哪些特征必须保持固定。</p>
          </article>
          <article className="rounded-xl border border-gray-200 p-7 shadow-sm bg-brand-light">
            <h2 className="text-2xl font-bold text-brand-dark mb-4">出货前证据</h2>
            <p className="text-brand-body leading-relaxed mb-4">证据应在买方仍能决定放行、暂停、返工或继续追问时提出。</p>
            <p className="text-brand-body leading-relaxed">有用证据包括批次测试摘要、照片、铭牌检查、包装细节、文件一致性，以及确认样品假设没有未经审查被改变。</p>
          </article>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          <article className="rounded-xl border border-gray-200 p-7 shadow-sm"><h2 className="text-2xl font-bold text-brand-dark mb-4">审查范围</h2><ul className="space-y-3 text-brand-body leading-relaxed">{reviewScope.map((item) => <li key={item} className="flex gap-3"><span className="mt-2 h-2 w-2 rounded-full bg-brand-accent shrink-0" /><span>{item}</span></li>)}</ul></article>
          <article className="rounded-xl border border-gray-200 p-7 shadow-sm bg-brand-light"><h2 className="text-2xl font-bold text-brand-dark mb-4">范围限制</h2><ul className="space-y-3 text-brand-body leading-relaxed">{limits.map((item) => <li key={item} className="flex gap-3"><span className="mt-2 h-2 w-2 rounded-full bg-brand-accent shrink-0" /><span>{item}</span></li>)}</ul></article>
        </div>

        <div className="rounded-xl bg-brand-dark p-8 text-white">
          <h2 className="text-2xl font-bold mb-3">需要泵用电机采购审查？</h2>
          <p className="text-gray-300 mb-6 max-w-2xl">请发送应用、供应商阶段、已知规格和主要担忧。第一步是判断该请求是否符合当前审查范围。</p>
          <Link href="/zh/request-assessment" className="inline-flex bg-brand-accent text-white font-semibold px-8 py-3.5 rounded-lg hover:bg-brand-accent/90 transition-colors text-sm">请求评估</Link>
        </div>
      </section>
    </main>
  );
}
