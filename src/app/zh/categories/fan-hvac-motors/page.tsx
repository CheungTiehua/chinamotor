import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "风机和 HVAC 电机采购 | chinamotor.org",
  description: "风机和 HVAC 电机采购审查要点，包括噪音、振动、发热、轴承、平衡、批次一致性和出货前证据。",
  robots: { index: false, follow: false },
};

const useCases = ["轴流和离心风机应用", "HVAC 设备和通风系统", "空气处理和家电电机组件", "噪音、发热和重复性重要的 OEM 应用"];

const commonRisks = [
  { title: "噪音和振动出现较晚", text: "样品在简单检查中可能听起来可以，但批量产品在真实工况下暴露轴承噪音、振动、不平衡或装配波动。" },
  { title: "热表现依赖应用场景", text: "温升取决于风量、外壳、工作制、绝缘等级、转速和安装环境。目录声明本身不能描述真实应用。" },
  { title: "平衡和轴承选择容易被忽略", text: "轴承等级、润滑、转子平衡、风叶负载、轴公差和安装对中都会影响噪音、寿命和质保风险。" },
  { title: "批次一致性可能不同于确认样品", text: "如果没有提前固定，量产中可能改变轴承、绕组细节、平衡纪律、控制器输入或测试阈值。" },
];

const parameterGroups = [
  { title: "应用数据", items: ["风机类型和风量环境", "电压、频率、相数和转速", "工作制和运行温度", "噪音和振动预期"] },
  { title: "电机构造", items: ["轴承类型和预期寿命", "绝缘等级和温升目标", "转子平衡和装配方式", "安装、轴、机座和防护细节"] },
  { title: "出货前证据", items: ["样品批准记录", "噪音或振动检查依据", "批次测试或检验摘要", "铭牌、包装、照片和文件匹配"] },
];

const reviewScope = ["在供应商比较前明确运行场景", "根据数据表、样品和现有测试证据审查供应商声明", "定义声学、热表现、轴承和平衡假设中必须保持固定的部分", "识别出货放行前应检查的证据"];
const limits = ["不替代正式产品认证。", "不替代目标市场合规审查。", "不验证买方完整风机或 HVAC 系统设计。", "不保证商业或技术结果。"];

export default function ZhFanHvacMotorsPage() {
  return (
    <main className="bg-white pt-28 pb-24">
      <section className="max-w-6xl mx-auto px-6">
        <p className="text-sm font-semibold text-brand-accent mb-4">风机和 HVAC 电机</p>
        <h1 className="text-4xl md:text-5xl font-bold text-brand-dark mb-6">风机和 HVAC 电机的风险常表现为噪音、发热或批次不一致。</h1>
        <p className="text-lg text-brand-body leading-relaxed max-w-3xl mb-12">这个品类适合早期审查，因为性能高度依赖应用场景、可重复生产以及出货前收集到的证据。</p>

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
            <p className="text-brand-body leading-relaxed mb-4">单个风机或 HVAC 电机样品可能无法暴露声学、振动、发热或寿命问题，这些问题可能在批量生产中出现。</p>
            <p className="text-brand-body leading-relaxed">审查应定义哪些轴承、平衡、绕组、控制器、测试和装配假设在生产开始后必须保持一致。</p>
          </article>
          <article className="rounded-xl border border-gray-200 p-7 shadow-sm bg-brand-light">
            <h2 className="text-2xl font-bold text-brand-dark mb-4">出货前证据</h2>
            <p className="text-brand-body leading-relaxed mb-4">出货阶段证据应帮助判断该批次是否仍与确认样品和约定假设保持一致。</p>
            <p className="text-brand-body leading-relaxed">有用证据包括检验摘要、铭牌数据、样品对比记录、包装照片、噪音或振动检查记录和文件一致性。</p>
          </article>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          <article className="rounded-xl border border-gray-200 p-7 shadow-sm"><h2 className="text-2xl font-bold text-brand-dark mb-4">审查范围</h2><ul className="space-y-3 text-brand-body leading-relaxed">{reviewScope.map((item) => <li key={item} className="flex gap-3"><span className="mt-2 h-2 w-2 rounded-full bg-brand-accent shrink-0" /><span>{item}</span></li>)}</ul></article>
          <article className="rounded-xl border border-gray-200 p-7 shadow-sm bg-brand-light"><h2 className="text-2xl font-bold text-brand-dark mb-4">范围限制</h2><ul className="space-y-3 text-brand-body leading-relaxed">{limits.map((item) => <li key={item} className="flex gap-3"><span className="mt-2 h-2 w-2 rounded-full bg-brand-accent shrink-0" /><span>{item}</span></li>)}</ul></article>
        </div>

        <div className="rounded-xl bg-brand-dark p-8 text-white">
          <h2 className="text-2xl font-bold mb-3">需要风机或 HVAC 电机采购审查？</h2>
          <p className="text-gray-300 mb-6 max-w-2xl">请发送应用、供应商阶段、已知规格和主要担忧。第一步是判断该请求是否符合当前审查范围。</p>
          <Link href="/zh/request-assessment" className="inline-flex bg-brand-accent text-white font-semibold px-8 py-3.5 rounded-lg hover:bg-brand-accent/90 transition-colors text-sm">请求评估</Link>
        </div>
      </section>
    </main>
  );
}
