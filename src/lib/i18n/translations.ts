export type Lang = "en" | "zh";
export type TranslationKey = keyof typeof translations;

export const translations = {
  // Navbar
  "nav.home": { en: "Home", zh: "首页" },
  "nav.protection": { en: "Protection", zh: "保护体系" },
  "nav.model": { en: "Model", zh: "模式" },
  "nav.verify": { en: "Verify", zh: "验证" },
  "nav.standards": { en: "Standards", zh: "标准" },
  "nav.experts": { en: "Experts", zh: "专家" },
  "nav.about": { en: "About", zh: "关于" },
  "nav.contact": { en: "Contact", zh: "联系" },

  // Hero
  "hero.h1": {
    en: "The Guardian of Your Motor Supply Chain in China.",
    zh: "中国电机供应链的守护者。",
  },
  "hero.h2": {
    en: "100% Transparent Buyer's Agent. Zero-Risk Pre-Compensation Protection. Backed by Decades of Industrial Excellence.",
    zh: "100%透明买家代理。零风险先行赔付保障。数十年工业卓越背书。",
  },
  "hero.cta1": { en: "Apply for Buyer's Agent Service", zh: "申请买家代理服务" },
  "hero.cta2": { en: "Verify a Supplier Certificate", zh: "验证供应商证书" },
  "hero.tagline": {
    en: "Your advocate. Not the factory's.",
    zh: "你的代理人，不是工厂的。",
  },
  "hero.trust.fee": { en: "Transparent 3–5% fee", zh: "透明 3–5% 服务费" },
  "hero.trust.precomp": { en: "Pre-compensation guaranteed", zh: "先行赔付保障" },
  "hero.trust.hk": { en: "Hong Kong entity", zh: "香港实体运营" },

  // Trust Bar
  "trust.founded": { en: "Founded", zh: "成立" },
  "trust.founded.value": { en: "2026", zh: "2026" },
  "trust.experience": { en: "Combined Manufacturing Experience", zh: "团队制造经验" },
  "trust.experience.value": { en: "30+ Years", zh: "30+ 年" },
  "trust.motors": { en: "Motors Produced by Our Team", zh: "团队累计生产电机" },
  "trust.motors.value": { en: "2M+ Units", zh: "200万+ 台" },
  "trust.zeroclaims": { en: "Pre-Compensation Claims", zh: "先行赔付记录" },
  "trust.zeroclaims.value": { en: "Zero", zh: "零" },

  // Paradox
  "paradox.title": {
    en: "The Hidden Cost of the \"Lowest Price\" Trap",
    zh: "「最低价」陷阱的隐形成本",
  },
  "paradox.body1": {
    en: "In the mechanical and electrical industry, chasing the rock-bottom price is a dangerous gamble. To survive destructive price wars, many factories are forced to cut corners—substituting copper with copper-clad aluminum, degrading insulation classes, or using refurbished bearings. These invisible compromises result in catastrophic motor burnouts, production line shutdowns, and hundreds of thousands of dollars in losses for overseas buyers.",
    zh: "在机电行业中，追逐最低价是一场危险的赌博。为了在毁灭性的价格战中生存，许多工厂被迫偷工减料——用铜包铝替代纯铜、降低绝缘等级、使用翻新轴承。这些看不见的妥协将导致灾难性的电机烧毁、生产线停摆，给海外买家带来数十万美元的损失。",
  },
  "paradox.body2": {
    en: "Our Philosophy: At chinamotor.org, we reject the race to the bottom. We secure a fair and reasonable profit margin for manufacturers. Why? Because a fair profit ensures the factory's technical dedication, and our ironclad on-site supervision translates into absolute security for your business. We don't save you pennies by risking your entire operation; we deliver verified, long-term cost efficiency.",
    zh: "我们的理念：在 chinamotor.org，我们拒绝逐底竞争。我们为制造商争取公平合理的利润空间。为什么？因为合理的利润确保了工厂的技术投入，而我们铁腕的现场监督则转化为您业务的绝对安全。我们不会为了一分钱的节省而赌上您的整个运营；我们交付的是经过验证的长期成本效益。",
  },
  "paradox.bad.title": { en: "The Race to the Bottom", zh: "逐底竞争" },
  "paradox.bad.1": {
    en: "Copper-clad aluminum windings — visually identical to pure copper, with 60% higher resistance",
    zh: "铝包铜绕组 — 外观与纯铜无异，电阻高出 60%",
  },
  "paradox.bad.2": {
    en: "Insulation class mislabeling — F-class labels on B-class materials, undetectable without laboratory analysis",
    zh: "绝缘等级虚标 — B 级材料贴 F 级标签，不通过实验室检测无法分辨",
  },
  "paradox.bad.3": {
    en: "Bearing grade substitution — standard-clearance bearings installed where C3 thermal-expansion bearings are specified",
    zh: "轴承等级调换 — 应使用 C3 热膨胀轴承的位置被替换为标准游隙轴承",
  },
  "paradox.bad.4": {
    en: "Nameplate power inflation — declared output exceeds actual winding capacity",
    zh: "铭牌功率虚标 — 标注输出功率超出实际绕组能力",
  },
  "paradox.good.title": { en: "The chinamotor Way", zh: "chinamotor 之道" },
  "paradox.good.1": {
    en: "Material composition verified at source — before production begins",
    zh: "生产启动前即完成原材料成分验证",
  },
  "paradox.good.2": {
    en: "On-site inspection by domain experts — not generalist QC inspectors",
    zh: "由对口领域的专家执行现场检查 — 而非通用型质检员",
  },
  "paradox.good.3": {
    en: "Pre-compensation mechanism — we absorb the financial risk first",
    zh: "先行赔付机制 — 财务风险由我方首先承担",
  },
  "paradox.good.4": {
    en: "Full traceability — from raw material batch to finished unit",
    zh: "全链路追溯 — 从原材料批次到成品整机",
  },

  // Protection
  "protection.title": { en: "Our 3-Layer Protection System", zh: "三层保护体系" },
  "protection.layer1.title": { en: "Pure Buyer's Agent", zh: "纯买家代理" },
  "protection.layer1.sub": { en: "100% Transparency", zh: "100%透明" },
  "protection.layer1.desc": {
    en: "We never markup. We break the trading company smoke-and-mirrors. We bring you directly into the factory, facilitate direct contracts, and work purely on a transparent, agreed-upon service fee or commission. Your goals are our goals.",
    zh: "我们从不加价。我们打破贸易公司的迷雾。我们直接带您进入工厂，促成直接合同，纯粹按照透明、双方约定的服务费或佣金模式工作。您的目标就是我们的目标。",
  },
  "protection.layer2.title": { en: "Sovereign Pre-Compensation", zh: "主权先行赔付" },
  "protection.layer2.sub": { en: "Zero Risk to You", zh: "您零风险" },
  "protection.layer2.desc": {
    en: "Overseas buyers dread cross-border disputes. If a quality deviation occurs under our certified scope, our Hong Kong entity activates a pre-compensation mechanism. We pay you first or dispatch replacement machinery immediately, taking the entire burden of recovery and domestic dispute resolution onto our own shoulders. Your risk is absolute zero.",
    zh: "海外买家最怕跨境纠纷。如果在我们的认证范围内出现质量偏差，我们的香港实体会启动先行赔付机制。我们先赔付给您或立即发运替换设备，将追偿和国内纠纷处理的全部负担扛在自己肩上。您的风险绝对为零。",
  },
  "protection.layer3.title": { en: "Crowdsourced Expert Network", zh: "众包专家网络" },
  "protection.layer3.sub": { en: "Real-Time Quality Control", zh: "实时质量管控" },
  "protection.layer3.desc": {
    en: "We do not rely on centralized, slow-moving QC inspectors. We leverage a nationwide network of thousands of senior local engineers, technical masters, and warehouse experts. Triggered via localized work-orders, they inspect factories on the ground, ensuring real-time compliance and pushing factories to maintain rigorous self-checks.",
    zh: "我们不依赖集中式、反应迟缓的质检员。我们利用遍布全国的数千名资深本地工程师、技术大师和仓储专家网络。通过本地化工单触发，他们在地面对工厂进行检查，确保实时合规，推动工厂保持严格的自我检查。",
  },

  // Model
  "model.title": { en: "Our Model & Compensation", zh: "我们的模式与报酬" },
  "model.intro": {
    en: "We operate on a fully transparent retainer model. No hidden markups. No trading-company smoke and mirrors. Your interests and ours are perfectly aligned.",
    zh: "我们采用完全透明的服务费模式。没有隐藏加价。没有贸易公司的烟雾弹。您的利益与我们的利益完全一致。",
  },
  "model.fee.title": { en: "Transparent Retainer Fee", zh: "透明服务费" },
  "model.fee.range": { en: "3% – 5%", zh: "3% – 5%" },
  "model.fee.unit": { en: "of contract value", zh: "合同金额" },
  "model.fee.desc": {
    en: "We charge a transparent service fee based on the total contract value. This fee covers end-to-end sourcing, factory vetting, ongoing on-site inspections, and our pre-compensation guarantee. No hidden costs, no surprise commissions.",
    zh: "我们根据合同总金额收取透明的服务费。该费用涵盖端到端采购、工厂审核、持续的现场检查以及我们的先行赔付保障。无隐藏成本，无意外佣金。",
  },
  "model.sla.title": { en: "Pre-Compensation SLA Framework", zh: "先行赔付 SLA 框架" },
  "model.sla.desc": {
    en: "Our Service Level Agreement defines the exact terms of our pre-compensation guarantee. If a quality deviation occurs within our certified scope, we pay first and resolve the dispute ourselves. Your cash flow and production line are never at risk.",
    zh: "我们的服务水平协议明确规定了先行赔付保障的具体条款。如果在我们的认证范围内出现质量偏差，我们先赔付，自行解决纠纷。您的现金流和生产线永远不会面临风险。",
  },
  "model.sla.btn": { en: "Download Framework Draft", zh: "下载框架草案" },
  "model.flow.title": { en: "How It Works", zh: "运作流程" },
  "model.flow.1.label": { en: "Overseas Buyer", zh: "海外买家" },
  "model.flow.1.sub": { en: "You", zh: "您" },
  "model.flow.2.label": { en: "chinamotor.org", zh: "chinamotor.org" },
  "model.flow.2.sub": { en: "Buyer's Agent", zh: "买家代理" },
  "model.flow.3.label": { en: "Certified Factory", zh: "认证工厂" },
  "model.flow.3.sub": { en: "Direct Contract", zh: "直接签约" },

  // Verify
  "verify.title": { en: "Verification Central", zh: "验证中心" },
  "verify.intro": {
    en: "Verify the authenticity of any chinamotor.org supplier certificate. Enter the 10-digit Certificate ID or the manufacturer's legal name to check their current status.",
    zh: "验证任何 chinamotor.org 供应商证书的真实性。输入10位证书ID或制造商法定名称，查询其当前状态。",
  },
  "verify.placeholder": {
    en: "Enter Certificate ID or Manufacturer Name...",
    zh: "输入证书ID或制造商名称...",
  },
  "verify.btn": { en: "Verify Now", zh: "立即验证" },
  "verify.verifying": { en: "Verifying...", zh: "验证中..." },
  "verify.idle": {
    en: "Enter a Certificate ID above to verify a supplier's chinamotor.org certification status.",
    zh: "在上方输入证书ID以验证供应商的 chinamotor.org 认证状态。",
  },
  "verify.active.badge": { en: "Active & Certified", zh: "有效 & 已认证" },
  "verify.certId": { en: "Certificate ID", zh: "证书编号" },
  "verify.company": { en: "Company Name", zh: "公司名称" },
  "verify.scope": { en: "Scope", zh: "认证范围" },
  "verify.lastInspect": { en: "Last On-Site Crowdsourced Inspection", zh: "最近一次众包现场检查" },
  "verify.eval": { en: "Evaluation Status", zh: "评估状态" },
  "verify.rawVerified": { en: "Raw Materials Verified", zh: "原材料已验证" },
  "verify.suspended.badge": { en: "Suspended", zh: "已暂停" },
  "verify.expired.badge": { en: "Expired", zh: "已过期" },
  "verify.reason": { en: "Reason", zh: "原因" },
  "verify.warning": {
    en: "Warning: This entity's quality backing is currently frozen by chinamotor.org.",
    zh: "警告：该实体的质量担保已被 chinamotor.org 冻结。",
  },
  "verify.fraud.badge": { en: "Unauthorized / Fraud Alert", zh: "未授权 / 欺诈警告" },
  "verify.fraud.status": {
    en: "Status: This ID does not exist or this factory is falsely using the chinamotor badge.",
    zh: "状态：此ID不存在，或该工厂正在冒用 chinamotor 认证标识。",
  },
  "verify.fraud.action": { en: "Action: Please immediately contact", zh: "行动：请立即联系" },
  "verify.fraud.report": { en: "to report intellectual fraud.", zh: "举报知识产权欺诈。" },

  // Standards
  "standards.title": { en: "chinamotor 2026 Standards", zh: "chinamotor 2026 标准体系" },
  "standards.intro": {
    en: "Our certification framework is the most rigorous in the industry. Every certified supplier must meet and continuously maintain these six pillars of quality assurance.",
    zh: "我们的认证框架是行业内最严格的。每家认证供应商必须满足并持续维护这六大质量保证支柱。",
  },
  "standards.s1.title": { en: "Raw Material Verification", zh: "原材料验证" },
  "standards.s1.desc": {
    en: "100% copper purity verification. Insulation grade certification (Class F minimum). No copper-clad aluminum or degraded materials permitted.",
    zh: "100%纯铜纯度验证。绝缘等级认证（F级最低）。严禁铜包铝或降级材料。",
  },
  "standards.s2.title": { en: "Manufacturing Process Audit", zh: "制造工艺审核" },
  "standards.s2.desc": {
    en: "Full production line audit covering winding, varnishing, assembly, and balancing. Factories must maintain documented quality control checkpoints.",
    zh: "全产线审核，涵盖绕线、浸漆、装配和动平衡。工厂必须维护文档化的质量控制检查点。",
  },
  "standards.s3.title": { en: "Performance Testing", zh: "性能测试" },
  "standards.s3.desc": {
    en: "IEC 60034-1 compliance testing. Efficiency verification per IE3/IE4 standards. Temperature rise, vibration, and noise level testing.",
    zh: "IEC 60034-1合规测试。IE3/IE4标准能效验证。温升、振动和噪音水平测试。",
  },
  "standards.s4.title": { en: "Unannounced Inspections", zh: "飞行检查" },
  "standards.s4.desc": {
    en: "Quarterly unannounced on-site inspections by our crowdsourced expert network. Real-time compliance monitoring prevents quality drift.",
    zh: "由众包专家网络进行的每季度突击现场检查。实时合规监控防止质量滑坡。",
  },
  "standards.s5.title": { en: "Traceability & Documentation", zh: "可追溯性与文档" },
  "standards.s5.desc": {
    en: "Full batch traceability from raw material to finished motor. Every certified motor carries a unique chinamotor traceability code.",
    zh: "从原材料到成品电机的全批次追溯。每台认证电机都带有唯一的 chinamotor 追溯码。",
  },
  "standards.s6.title": { en: "Pre-Compensation Guarantee", zh: "先行赔付保障" },
  "standards.s6.desc": {
    en: "All certified suppliers are backed by our Hong Kong entity's pre-compensation mechanism. Quality deviation = immediate payout or replacement.",
    zh: "所有认证供应商均由我们香港实体的先行赔付机制担保。质量偏差 = 立即赔付或换货。",
  },

  // Experts
  "experts.title": { en: "Experts Portal", zh: "专家门户" },
  "experts.intro": {
    en: "Our nationwide network of senior engineers and technical masters. Every inspector is vetted, localized, and triggered via work-orders to ensure real-time, on-the-ground quality verification.",
    zh: "我们的全国资深工程师和技术大师网络。每位检查员都经过严格审核、本地化部署，通过工单触发以确保实时的现场质量验证。",
  },
  "experts.years": { en: "yrs experience", zh: "年经验" },

  // About
  "about.title": { en: "About chinamotor", zh: "关于 chinamotor" },
  "about.p1": {
    en: "chinamotor.org was founded in 2026 by a team with 30+ years of combined experience in China's motor manufacturing industry — spanning production engineering, quality management, and international trade compliance.",
    zh: "chinamotor.org 成立于 2026 年，创始团队在中国电机制造业拥有 30 年以上综合经验——涵盖生产工程、质量管理和国际贸易合规。",
  },
  "about.p2": {
    en: "Prior to founding chinamotor, our team members held senior technical and operational roles at major motor manufacturing facilities. This background provides us with an engineering-level understanding of production processes, material science, and the specific points in the manufacturing chain where quality deviations most frequently occur.",
    zh: "在创立 chinamotor 之前，团队成员曾在大型电机制造企业担任高级技术和运营职务。这一背景使我们能够在工程层面理解生产流程、材料科学，以及制造链中最常出现质量偏差的具体节点。",
  },
  "about.p3": {
    en: "We established chinamotor.org to apply this expertise on behalf of international buyers — operating as a transparent procurement agent with aligned incentives and a systematic, verifiable approach to quality assurance.",
    zh: "我们建立 chinamotor.org，旨在将这一专业能力服务于国际买家——作为利益对齐的透明采购代理，以系统化、可验证的方式执行质量保障。",
  },

  // Case Studies (placeholder)
  "cases.title": { en: "Client Results", zh: "客户案例" },
  "cases.subtitle": {
    en: "Representative engagements from our team's prior professional experience.",
    zh: "来自团队过往从业经历中的代表性项目。",
  },
  "cases.1.title": {
    en: "European Automation Integrator",
    zh: "欧洲自动化集成商",
  },
  "cases.1.desc": {
    en: "Sourced 500+ industrial motors annually across three Chinese provinces. Implemented raw material verification protocol that reduced field failure rate to under 0.3%.",
    zh: "每年跨三个中国省份采购 500+ 台工业电机。实施原材料验证协议，将现场故障率降至 0.3% 以下。",
  },
  "cases.2.title": {
    en: "Southeast Asian Pump Manufacturer",
    zh: "东南亚水泵制造商",
  },
  "cases.2.desc": {
    en: "Qualified a secondary supply base of four certified factories for IE3-grade pump motors. Achieved 22% cost reduction while maintaining full IEC 60034 compliance.",
    zh: "为 IE3 级水泵电机认证了四个备用供应工厂。在保持完全 IEC 60034 合规的同时实现 22% 成本降低。",
  },
  "cases.3.title": {
    en: "North American OEM — Heavy Industry",
    zh: "北美 OEM — 重工业",
  },
  "cases.3.desc": {
    en: "Managed end-to-end procurement for a custom high-torque motor program. Delivered 100% on-time shipment across 12-month production cycle with zero quality claims.",
    zh: "全程管理定制高扭矩电机采购项目。在 12 个月生产周期内实现 100% 准时交货，零质量投诉。",
  },
  "cases.note": {
    en: "Note: These cases reflect work performed by team members prior to the launch of chinamotor.org. Client identities have been generalized for confidentiality.",
    zh: "说明：以上案例反映团队成员在 chinamotor.org 上线之前的工作成果。客户身份已做脱敏处理。",
  },

  // Testimonials (placeholder)
  "testimonials.title": { en: "What Clients Say", zh: "客户评价" },
  "testimonials.1.quote": {
    en: "\"The depth of technical knowledge this team brings is exceptional. They don't just inspect — they understand the engineering behind every component.\"",
    zh: "「这个团队带来的技术深度非同寻常。他们不只是检查——他们理解每个部件背后的工程原理。」",
  },
  "testimonials.1.author": { en: "Procurement Director, European Industrial Group", zh: "采购总监，欧洲工业集团" },
  "testimonials.2.quote": {
    en: "\"Having someone on the ground who can tell the difference between F-class and B-class varnish by looking at it — that's the value you can't put a price on.\"",
    zh: "「有人在现场能一眼分辨 F 级和 B 级浸渍漆——这种价值无法用价格衡量。」",
  },
  "testimonials.2.author": { en: "VP Supply Chain, North American OEM", zh: "供应链副总裁，北美 OEM" },
  "testimonials.3.quote": {
    en: "\"The pre-compensation mechanism gave our board the confidence to move forward. In 30 years of sourcing from China, I've never seen an agent put their own money on the line.\"",
    zh: "「先行赔付机制给了我们董事会推进的信心。在中国采购 30 年，我从没见过哪个代理敢把自己的钱押上去。」",
  },
  "testimonials.3.author": { en: "CEO, Southeast Asian Manufacturing Group", zh: "CEO，东南亚制造集团" },
  "testimonials.note": {
    en: "Testimonials from team members' prior professional engagements. Names withheld pending publication approval.",
    zh: "评价来自团队成员过往职业经历。署名待公开发布审批。",
  },

  // Comparison
  "compare.title": { en: "Two Ways to Source Motors from China", zh: "从中国采购电机的两种方式" },
  "compare.left.title": { en: "Going It Alone", zh: "自己找" },
  "compare.left.time": { en: "6–12 months to identify qualified suppliers", zh: "6–12 个月找到合格供应商" },
  "compare.left.risk": { en: "No recourse for quality failures", zh: "质量问题无追索渠道" },
  "compare.left.cost": { en: "Hidden costs from trial orders and rework", zh: "试单、返工的隐形成本" },
  "compare.left.quality": { en: "Relies on factory self-reporting", zh: "依赖工厂自检自报" },
  "compare.right.title": { en: "With chinamotor", zh: "用 chinamotor" },
  "compare.right.time": { en: "4–6 weeks to vetted, certified factory", zh: "4–6 周对接已审核的认证工厂" },
  "compare.right.risk": { en: "Pre-compensation — we pay first", zh: "先行赔付 — 我们先赔" },
  "compare.right.cost": { en: "Transparent 3–5% fee, no surprises", zh: "透明 3–5% 费用，无隐藏" },
  "compare.right.quality": { en: "Independent, unannounced expert inspections", zh: "独立的突击专家检查" },

  // Chat Widget
  "chat.title": { en: "chinamotor AI Consultant", zh: "chinamotor AI 顾问" },
  "chat.subtitle": { en: "Powered by industry knowledge base", zh: "由行业知识库驱动" },
  "chat.placeholder": { en: "Ask about motors, sourcing, quality...", zh: "询问电机、采购、质量问题..." },
  "chat.welcome": {
    en: "Hello. I'm chinamotor's AI consultant. I can help with motor technical questions, China procurement strategy, quality verification methods, or anything about our buyer's agent service. What would you like to know?",
    zh: "你好，我是 chinamotor 的 AI 顾问。我可以解答电机技术问题、中国采购策略、质量验证方法，以及关于我们买家代理服务的任何疑问。请问有什么可以帮你的？",
  },
  "chat.error": {
    en: "I'm having trouble connecting right now. Please try again, or email us at contact@chinamotor.org for immediate assistance.",
    zh: "我现在连接遇到问题，请重试，或发送邮件至 contact@chinamotor.org 获取即时帮助。",
  },
  "chat.open": { en: "Open chat", zh: "打开对话" },
  "chat.close": { en: "Close chat", zh: "关闭对话" },

  // Navbar a11y
  "nav.toggleLang": { en: "Toggle language", zh: "切换语言" },
  "nav.toggleMenu": { en: "Toggle menu", zh: "切换菜单" },

  // FAQ
  "faq.title": { en: "Frequently Asked Questions", zh: "常见问题" },
  "faq.q1": { en: "How do you select and vet factories?", zh: "你们如何筛选和审核工厂？" },
  "faq.a1": {
    en: "We evaluate factories against our six-pillar certification framework — raw material verification, process audit, performance testing, unannounced inspections, traceability, and pre-compensation readiness. Only factories that meet all criteria are approved. Our team's manufacturing background means we audit with an engineer's eye, not a checklist.",
    zh: "我们根据六大支柱认证框架评估工厂——原材料验证、工艺审核、性能测试、飞行检查、可追溯性和先行赔付就绪度。只有满足全部标准的工厂才获批准。我们团队的制造背景意味着我们以工程师的眼光进行审核，而非勾选清单。",
  },
  "faq.q2": { en: "What exactly does the 3–5% fee cover?", zh: "3–5% 的费用具体包含什么？" },
  "faq.a2": {
    en: "The fee covers end-to-end service: supplier identification and vetting, factory audit, ongoing on-site inspections during production, pre-shipment testing, logistics coordination, and our pre-compensation guarantee. There are no additional commissions, no hidden markups, and no surprise charges.",
    zh: "该费用涵盖端到端服务：供应商识别与审核、工厂审计、生产期间的持续现场检查、出货前测试、物流协调以及我们的先行赔付保障。没有额外佣金、没有隐藏加价、没有意外收费。",
  },
  "faq.q3": { en: "How does the pre-compensation mechanism actually work?", zh: "先行赔付机制如何实际运作？" },
  "faq.a3": {
    en: "If a quality deviation is confirmed within our certified scope, our Hong Kong entity initiates compensation within 5 business days or arranges immediate replacement shipment. We then handle the domestic dispute resolution and factory recovery independently — you are not involved in that process. No litigation required on your part.",
    zh: "如果在我们认证范围内确认了质量偏差，我们的香港实体在 5 个工作日内启动赔付或安排立即更换发货。我们随后独立处理国内纠纷解决和工厂追偿——您不参与该过程。您无需提起诉讼。",
  },
  "faq.q4": { en: "Why shouldn't I just work with a factory directly?", zh: "我为什么不直接和工厂合作？" },
  "faq.a4": {
    en: "You can. Many buyers do. The challenge is asymmetric information: a factory's incentive is to present itself in the best possible light, and the cost of verifying claims falls entirely on you. We level that asymmetry. We know, from decades on the other side of the table, what to look for and what questions factories hope you won't ask.",
    zh: "你可以。很多买家都这么做。挑战在于信息不对称：工厂的动机是以最好的方式展示自己，而验证这些声明的成本完全由你承担。我们消除了这种不对称。凭着在桌子另一端坐了几十年的经验，我们知道该看什么，也知道工厂希望你问不出的问题是什么。",
  },
  "faq.q5": { en: "What types of motors do you cover?", zh: "你们覆盖哪些类型的电机？" },
  "faq.a5": {
    en: "Industrial AC motors (IE3/IE4), pump motors, servo motors, high-voltage motors, and custom OEM motor programs. Our team's manufacturing experience spans all major categories. If your specific motor type falls outside our direct expertise, we will tell you upfront rather than pretend otherwise.",
    zh: "工业交流电机（IE3/IE4）、水泵电机、伺服电机、高压电机以及定制 OEM 电机项目。我们团队的制造经验覆盖所有主要类别。如果您的特定电机类型超出我们的直接专业范围，我们会事先告知，而非假装懂行。",
  },
  "faq.q6": { en: "Is there a minimum order requirement?", zh: "有最低订单要求吗？" },
  "faq.a6": {
    en: "No rigid minimum. We work with orders of all sizes. For very small pilot orders, we will help you set realistic expectations about pricing and factory willingness — and we won't push you into commitments that don't make economic sense.",
    zh: "没有硬性最低要求。我们处理各种规模的订单。对于非常小的试单，我们会帮您对定价和工厂配合度设定合理预期——我们不会推动您做出不经济的承诺。",
  },

  // Contact
  "contact.title": { en: "Get Started", zh: "开始合作" },
  "contact.intro": {
    en: "Ready to secure your motor supply chain? Contact our team to discuss your sourcing needs and begin your zero-risk procurement journey.",
    zh: "准备好保障您的电机供应链了吗？联系我们的团队，讨论您的采购需求，开启零风险采购之旅。",
  },
  "contact.email": { en: "Email us", zh: "发送邮件" },
  "contact.phone": { en: "We'll respond within 24 hours", zh: "我们会在24小时内回复" },

  // Footer
  "footer.about.title": { en: "chinamotor.org", zh: "chinamotor.org" },
  "footer.about.desc": {
    en: "The Guardian of Your Motor Supply Chain in China. We deliver verified quality, absolute transparency, and zero-risk procurement for overseas buyers.",
    zh: "中国电机供应链的守护者。我们为海外买家提供经验证的质量、绝对的透明度和零风险采购。",
  },
  "footer.links.title": { en: "Quick Links", zh: "快速链接" },
  "footer.links.privacy": { en: "Privacy Policy", zh: "隐私政策" },
  "footer.links.terms": { en: "Terms of Service", zh: "服务条款" },
  "footer.links.sla": { en: "Pre-Compensation SLA Framework", zh: "先行赔付SLA框架" },
  "footer.links.report": { en: "Report Fraud", zh: "举报欺诈" },
  "footer.contact.title": { en: "Contact", zh: "联系我们" },
  "footer.contact.location": { en: "Hong Kong SAR — Operating Entity", zh: "香港特别行政区 — 运营实体" },
  "footer.copyright": {
    en: "© 2026 chinamotor.org. All rights reserved.",
    zh: "© 2026 chinamotor.org. 保留所有权利。",
  },
} as const;

export const translationsMap: Record<string, { en: string; zh: string }> =
  translations;
