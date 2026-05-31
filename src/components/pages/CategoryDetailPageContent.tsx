import Link from "next/link";

const content = {
  "pump-motors": {
    en: {
      eyebrow: "Pump Motors",
      title: "Pump motor sourcing requires more than matching a catalog model.",
      intro:
        "Pump motors are a practical early focus because the application can usually be defined clearly and several recurring risks can be reviewed before production or shipment.",
      risksTitle: "Common sourcing risks",
      parametersTitle: "Parameters that should be fixed early",
      sampleTitle: "Sample-to-production review",
      shipmentTitle: "Pre-shipment evidence",
      scopeTitle: "Review scope",
      limitsTitle: "Scope limits",
      ctaTitle: "Need a pump motor sourcing review?",
      ctaText:
        "Send the application, supplier stage, known specifications, and main concern. The first step is to decide whether the request fits the current review scope.",
      ctaButton: "Request Assessment",
      ctaHref: "/request-assessment",
      useCases: ["Water pumps and circulation pumps", "Agricultural and irrigation pump systems", "Industrial pump assemblies", "OEM pump applications that require stable repeat orders"],
      commonRisks: [
        { title: "Unclear operating conditions", text: "A motor that appears acceptable on a datasheet may be unsuitable if load profile, ambient temperature, duty cycle, voltage, frequency, or pump curve assumptions are not defined early." },
        { title: "Heat and insulation mismatch", text: "Temperature rise, insulation class, enclosure protection, cooling condition, and expected service life should be reviewed together, not as isolated catalog claims." },
        { title: "Bearing and shaft assumptions", text: "Bearing selection, shaft dimensions, mounting, frame compatibility, axial or radial load assumptions, and sealing requirements can create problems after assembly." },
        { title: "Sample-to-batch drift", text: "The approved sample may not prove that the production batch uses the same materials, winding details, bearing grade, test method, or process discipline." },
      ],
      parameterGroups: [
        { title: "Application data", items: ["Pump type and duty cycle", "Load profile and starting condition", "Ambient temperature and working environment", "Voltage, frequency, phase, and speed"] },
        { title: "Motor construction", items: ["Insulation class and temperature-rise target", "Bearing specification and expected life", "Shaft, frame, mounting, and enclosure details", "Cooling method and protection rating"] },
        { title: "Evidence before shipment", items: ["Sample approval record", "Batch consistency evidence", "Final inspection or test summary", "Photos, nameplate data, packing, and document match"] },
      ],
      sampleParagraphs: [
        "A pump motor sample can pass basic checks while the production batch later changes materials, winding details, bearing grade, varnishing, testing discipline, or sub-supplier inputs.",
        "The useful question is not only whether the sample works. It is which characteristics must remain fixed when the supplier moves from sample preparation to repeatable batch production.",
      ],
      shipmentParagraphs: [
        "Evidence should be requested while the buyer can still decide whether to release, hold, rework, or ask further questions about the batch.",
        "Useful evidence may include batch test summaries, photos, nameplate checks, packing details, document consistency, and confirmation that approved sample assumptions were not changed without review.",
      ],
      reviewScope: ["Clarify application requirements before supplier comparison", "Review supplier claims against drawings, datasheets, samples, and documents", "Define what must stay consistent from approved sample to production batch", "Identify pre-shipment evidence that should be reviewed before release"],
      limits: ["It does not replace formal product certification.", "It does not replace destination-market compliance review.", "It does not validate the buyer's complete pump system design.", "It does not guarantee commercial or technical outcomes."],
    },
    zh: {
      eyebrow: "泵用电机",
      title: "泵用电机采购不只是匹配一个目录型号。",
      intro:
        "泵用电机是较适合作为早期重点的品类，因为应用通常可以清楚定义，且若干反复出现的风险可以在生产或出货前审查。",
      risksTitle: "常见采购风险",
      parametersTitle: "应尽早固定的参数",
      sampleTitle: "样品到量产审查",
      shipmentTitle: "出货前证据",
      scopeTitle: "审查范围",
      limitsTitle: "范围限制",
      ctaTitle: "需要泵用电机采购审查？",
      ctaText:
        "请发送应用、供应商阶段、已知规格和主要担忧。第一步是判断该请求是否符合当前审查范围。",
      ctaButton: "请求评估",
      ctaHref: "/zh/request-assessment",
      useCases: ["水泵和循环泵", "农业和灌溉泵系统", "工业泵组件", "需要稳定重复订单的 OEM 泵类应用"],
      commonRisks: [
        { title: "运行条件不清楚", text: "如果负载曲线、环境温度、工作制、电压、频率或泵曲线假设没有提前定义，数据表上看起来合适的电机也可能不适用。" },
        { title: "发热和绝缘不匹配", text: "温升、绝缘等级、防护结构、冷却条件和预期寿命应一起审查，而不是孤立看目录声明。" },
        { title: "轴承和轴伸假设", text: "轴承选择、轴尺寸、安装方式、机座兼容性、轴向或径向载荷假设和密封要求，都可能在装配后造成问题。" },
        { title: "样品到批次偏差", text: "确认样品不能证明批量产品一定使用相同材料、绕组细节、轴承等级、测试方法或工艺纪律。" },
      ],
      parameterGroups: [
        { title: "应用数据", items: ["泵类型和工作制", "负载曲线和启动条件", "环境温度和工作环境", "电压、频率、相数和转速"] },
        { title: "电机构造", items: ["绝缘等级和温升目标", "轴承规格和预期寿命", "轴、机座、安装和外壳细节", "冷却方式和防护等级"] },
        { title: "出货前证据", items: ["样品批准记录", "批次一致性证据", "最终检验或测试摘要", "照片、铭牌数据、包装和文件匹配"] },
      ],
      sampleParagraphs: [
        "泵用电机样品可能通过基本检查，但量产批次随后改变材料、绕组细节、轴承等级、浸漆、测试纪律或二级供应商输入。",
        "有用的问题不只是样品是否能工作，而是当供应商从样品准备进入可重复批量生产时，哪些特征必须保持固定。",
      ],
      shipmentParagraphs: [
        "证据应在买方仍能决定放行、暂停、返工或继续追问时提出。",
        "有用证据包括批次测试摘要、照片、铭牌检查、包装细节、文件一致性，以及确认样品假设没有未经审查被改变。",
      ],
      reviewScope: ["在供应商比较前明确应用要求", "根据图纸、数据表、样品和文件审查供应商声明", "定义从确认样品到批量生产必须保持一致的内容", "识别出货放行前应审查的证据"],
      limits: ["不替代正式产品认证。", "不替代目标市场合规审查。", "不验证买方完整泵系统设计。", "不保证商业或技术结果。"],
    },
  },
  "fan-hvac-motors": {
    en: {
      eyebrow: "Fan and HVAC Motors",
      title: "Fan and HVAC motor risk often appears as noise, heat, or inconsistent batches.",
      intro:
        "This category is useful for early review because performance is closely tied to application context, repeatable production, and evidence collected before shipment.",
      risksTitle: "Common sourcing risks",
      parametersTitle: "Parameters that should be fixed early",
      sampleTitle: "Sample-to-production review",
      shipmentTitle: "Pre-shipment evidence",
      scopeTitle: "Review scope",
      limitsTitle: "Scope limits",
      ctaTitle: "Need a fan or HVAC motor sourcing review?",
      ctaText:
        "Send the application, supplier stage, known specifications, and main concern. The first step is to decide whether the request fits the current review scope.",
      ctaButton: "Request Assessment",
      ctaHref: "/request-assessment",
      useCases: ["Axial and centrifugal fan applications", "HVAC equipment and ventilation systems", "Air handling and appliance motor assemblies", "OEM applications where noise, heat, and repeatability matter"],
      commonRisks: [
        { title: "Noise and vibration appear late", text: "A sample may sound acceptable in a simple check, while batch units reveal bearing noise, vibration, imbalance, or assembly variation under real operating conditions." },
        { title: "Thermal performance is application dependent", text: "Temperature rise depends on airflow, enclosure, duty cycle, insulation class, speed, and installation context. A catalog claim alone may not describe the real application." },
        { title: "Balancing and bearing choices are easy to overlook", text: "Bearing grade, lubrication, rotor balance, fan load, shaft tolerance, and mounting alignment can affect noise, lifetime, and warranty exposure." },
        { title: "Batch consistency can differ from the approved sample", text: "Production may change bearings, winding details, balancing discipline, controller inputs, or test thresholds unless those assumptions are fixed before release." },
      ],
      parameterGroups: [
        { title: "Application data", items: ["Fan type and airflow context", "Voltage, frequency, phase, and speed", "Duty cycle and operating temperature", "Noise and vibration expectations"] },
        { title: "Motor construction", items: ["Bearing type and expected life", "Insulation class and temperature-rise target", "Rotor balance and assembly method", "Mounting, shaft, frame, and protection details"] },
        { title: "Evidence before shipment", items: ["Sample approval record", "Noise or vibration check basis", "Batch test or inspection summary", "Nameplate, packing, photos, and document match"] },
      ],
      sampleParagraphs: [
        "A single fan or HVAC motor sample may not reveal acoustic, vibration, heat, or lifetime issues that appear across a production batch.",
        "The review should define which bearing, balancing, winding, controller, test, and assembly assumptions must remain consistent when production starts.",
      ],
      shipmentParagraphs: [
        "Shipment-stage evidence should help determine whether the batch remains aligned with the approved sample and agreed assumptions.",
        "Useful evidence may include inspection summaries, nameplate data, sample comparison records, packing photos, noise or vibration check notes, and document consistency.",
      ],
      reviewScope: ["Clarify the operating context before supplier comparison", "Review supplier claims against datasheets, samples, and available test evidence", "Define which acoustic, thermal, bearing, and balancing assumptions must remain fixed", "Identify shipment-stage evidence that should be checked before release"],
      limits: ["It does not replace formal product certification.", "It does not replace destination-market compliance review.", "It does not validate the buyer's complete fan or HVAC system design.", "It does not guarantee commercial or technical outcomes."],
    },
    zh: {
      eyebrow: "风机和 HVAC 电机",
      title: "风机和 HVAC 电机的风险常表现为噪音、发热或批次不一致。",
      intro:
        "这个品类适合早期审查，因为性能高度依赖应用场景、可重复生产以及出货前收集到的证据。",
      risksTitle: "常见采购风险",
      parametersTitle: "应尽早固定的参数",
      sampleTitle: "样品到量产审查",
      shipmentTitle: "出货前证据",
      scopeTitle: "审查范围",
      limitsTitle: "范围限制",
      ctaTitle: "需要风机或 HVAC 电机采购审查？",
      ctaText:
        "请发送应用、供应商阶段、已知规格和主要担忧。第一步是判断该请求是否符合当前审查范围。",
      ctaButton: "请求评估",
      ctaHref: "/zh/request-assessment",
      useCases: ["轴流和离心风机应用", "HVAC 设备和通风系统", "空气处理和家电电机组件", "噪音、发热和重复性重要的 OEM 应用"],
      commonRisks: [
        { title: "噪音和振动出现较晚", text: "样品在简单检查中可能听起来可以，但批量产品在真实工况下暴露轴承噪音、振动、不平衡或装配波动。" },
        { title: "热表现依赖应用场景", text: "温升取决于风量、外壳、工作制、绝缘等级、转速和安装环境。目录声明本身不能描述真实应用。" },
        { title: "平衡和轴承选择容易被忽略", text: "轴承等级、润滑、转子平衡、风叶负载、轴公差和安装对中都会影响噪音、寿命和质保风险。" },
        { title: "批次一致性可能不同于确认样品", text: "如果没有提前固定，量产中可能改变轴承、绕组细节、平衡纪律、控制器输入或测试阈值。" },
      ],
      parameterGroups: [
        { title: "应用数据", items: ["风机类型和风量环境", "电压、频率、相数和转速", "工作制和运行温度", "噪音和振动预期"] },
        { title: "电机构造", items: ["轴承类型和预期寿命", "绝缘等级和温升目标", "转子平衡和装配方式", "安装、轴、机座和防护细节"] },
        { title: "出货前证据", items: ["样品批准记录", "噪音或振动检查依据", "批次测试或检验摘要", "铭牌、包装、照片和文件匹配"] },
      ],
      sampleParagraphs: [
        "单个风机或 HVAC 电机样品可能无法暴露声学、振动、发热或寿命问题，这些问题可能在批量生产中出现。",
        "审查应定义哪些轴承、平衡、绕组、控制器、测试和装配假设在生产开始后必须保持一致。",
      ],
      shipmentParagraphs: [
        "出货阶段证据应帮助判断该批次是否仍与确认样品和约定假设保持一致。",
        "有用证据包括检验摘要、铭牌数据、样品对比记录、包装照片、噪音或振动检查记录和文件一致性。",
      ],
      reviewScope: ["在供应商比较前明确运行场景", "根据数据表、样品和现有测试证据审查供应商声明", "定义声学、热表现、轴承和平衡假设中必须保持固定的部分", "识别出货放行前应检查的证据"],
      limits: ["不替代正式产品认证。", "不替代目标市场合规审查。", "不验证买方完整风机或 HVAC 系统设计。", "不保证商业或技术结果。"],
    },
  },
};

type Category = keyof typeof content;
type Locale = "en" | "zh";

export default function CategoryDetailPageContent({ category, locale = "en" }: { category: Category; locale?: Locale }) {
  const t = content[category][locale];

  return (
    <main className="bg-white pt-28 pb-24">
      <section className="max-w-6xl mx-auto px-6">
        <p className="text-sm font-semibold text-brand-accent mb-4">{t.eyebrow}</p>
        <h1 className="text-4xl md:text-5xl font-bold text-brand-dark mb-6">{t.title}</h1>
        <p className="text-lg text-brand-body leading-relaxed max-w-3xl mb-12">{t.intro}</p>

        <div className="grid lg:grid-cols-4 gap-4 mb-14">
          {t.useCases.map((item) => <div key={item} className="rounded-xl border border-gray-200 bg-brand-light p-5 text-sm font-medium text-brand-dark">{item}</div>)}
        </div>

        <div className="mb-16">
          <h2 className="text-2xl font-bold text-brand-dark mb-6">{t.risksTitle}</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {t.commonRisks.map((risk) => <article key={risk.title} className="rounded-xl border border-gray-200 p-6 shadow-sm"><h3 className="text-lg font-bold text-brand-dark mb-3">{risk.title}</h3><p className="text-brand-body leading-relaxed">{risk.text}</p></article>)}
          </div>
        </div>

        <div className="mb-16">
          <h2 className="text-2xl font-bold text-brand-dark mb-6">{t.parametersTitle}</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {t.parameterGroups.map((group) => (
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
            <h2 className="text-2xl font-bold text-brand-dark mb-4">{t.sampleTitle}</h2>
            <p className="text-brand-body leading-relaxed mb-4">{t.sampleParagraphs[0]}</p>
            <p className="text-brand-body leading-relaxed">{t.sampleParagraphs[1]}</p>
          </article>

          <article className="rounded-xl border border-gray-200 p-7 shadow-sm bg-brand-light">
            <h2 className="text-2xl font-bold text-brand-dark mb-4">{t.shipmentTitle}</h2>
            <p className="text-brand-body leading-relaxed mb-4">{t.shipmentParagraphs[0]}</p>
            <p className="text-brand-body leading-relaxed">{t.shipmentParagraphs[1]}</p>
          </article>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          <article className="rounded-xl border border-gray-200 p-7 shadow-sm"><h2 className="text-2xl font-bold text-brand-dark mb-4">{t.scopeTitle}</h2><ul className="space-y-3 text-brand-body leading-relaxed">{t.reviewScope.map((item) => <li key={item} className="flex gap-3"><span className="mt-2 h-2 w-2 rounded-full bg-brand-accent shrink-0" /><span>{item}</span></li>)}</ul></article>
          <article className="rounded-xl border border-gray-200 p-7 shadow-sm bg-brand-light"><h2 className="text-2xl font-bold text-brand-dark mb-4">{t.limitsTitle}</h2><ul className="space-y-3 text-brand-body leading-relaxed">{t.limits.map((item) => <li key={item} className="flex gap-3"><span className="mt-2 h-2 w-2 rounded-full bg-brand-accent shrink-0" /><span>{item}</span></li>)}</ul></article>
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
