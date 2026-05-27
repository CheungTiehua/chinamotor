# 06｜当前网站现状审计与差距分析（内部中文脚手架）

> 本文档基于当前 `cheungtiehua/chinamotor` 代码状态进行审计。目标是判断现有站点与新版定位之间的差距，为后续改版路线图服务。

## 1. 技术底座现状

当前项目是 Next.js 项目，使用 React、Tailwind、OpenNext Cloudflare 部署路径。

`package.json` 已有：

- `next dev -p 4080`
- `prebuild: node scripts/build-kb.js`
- `build: next build`
- `cf-build: npm run build && npx opennextjs-cloudflare`

判断：技术底座可以继续使用，不需要迁移 WordPress，也不需要重做为 Astro。

## 2. 当前页面结构

当前 `src/app/page.tsx` 是单页长落地页，按组件堆叠：

1. HeroSection
2. TrustBar
3. ParadoxSection
4. ComparisonSection
5. ProtectionSection
6. ModelSection
7. VerifySection
8. StandardsSection
9. ExpertsSection
10. CasesSection
11. FAQSection
12. AboutSection
13. ContactSection

判断：当前站点是旧 PDF 方案的单页实现，仍然围绕“保护体系、模式、验证、标准、专家、案例”展开，而不是围绕“采购者知识库 + 买方服务 + 品类筛选”展开。

## 3. 当前导航问题

当前 Navbar 是锚点式导航，导航项包括：

- Home
- Protection
- Model
- Verify
- Standards
- Experts
- About
- Contact

问题：

- 导航仍以旧平台功能为中心，而不是采购者决策路径。
- `Verify` 和 `Experts` 过早公开，会把网站带向公开认证查询和国内专家招募。
- 导航里有中文切换按钮，不符合最终英文站原则。
- 当前导航没有 `Sourcing Risks`、`Motor Categories`、`Knowledge Base`、`Buyer-Side Service` 这些新定位关键入口。

## 4. 中文语言包问题

当前项目存在完整 `en / zh` 双语翻译体系，`LanguageContext` 默认 SSR 为英文，但用户可切换到中文，并保存在 localStorage 和 cookie 中。

问题：

- 用户已明确：中文只作为内部脚手架，最终成品不提供中文版。
- 当前中文切换是前台产品功能，后续应拆除。
- 中文内容可以保留在 `docs/strategy` 或内部草稿中，但不应作为正式站点功能存在。

处理建议：

- 第一阶段先不急删代码，避免破坏页面。
- 改版时移除前台语言切换入口。
- 逐步将正式页面改为英文静态文案。
- 如果仍保留 i18n 机制，也只作为开发过渡，不暴露给用户。

## 5. 当前文案风险

当前翻译文件中存在多个需要重写的高风险表达，例如：

- `Zero-Risk Pre-Compensation Protection`
- `Pre-compensation guaranteed`
- `Your risk is absolute zero`
- `absolute security for your business`
- `we absorb the financial risk first`
- `Certified Factory`
- `Verify a Supplier Certificate`

问题：

- 过度承诺。
- 容易被理解为保险、担保或法定认证。
- 与“不承诺绝对无风险”的新版原则冲突。
- 与“不公开具体企业、不做公开供应商认证查询”的原则冲突。

处理建议：

- 将 `Zero-Risk` 改为 `Risk-Controlled`。
- 将 `Pre-Compensation` 改为 `Pre-Agreed Quality Response Framework` 或更克制表达。
- 将 `Certified Factory` 改为 `Verified under a buyer-side framework`。
- 将 `Verify a Supplier Certificate` 改为 `Understand Our Verification Framework`。

## 6. 当前知识库现状

当前项目已有 `scripts/build-kb.js`，会读取 `knowledge-base/*.md` 并生成 `src/lib/rag/kb-embedded.ts`。

当前生成知识库包含：

- China Motor Procurement Guide
- chinamotor.org Service Overview
- Motor Technical Standards
- Common Quality Frauds in Motor Manufacturing

优点：

- 已有 Markdown 知识库机制。
- 已有采购风险、质量欺诈和技术标准基础内容。
- 不需要从零搭建知识库技术机制。

问题：

- 当前知识库仍有“中国电机制造版图”式内容，容易偏向产业介绍。
- 当前知识库仍含 `Pre-Compensation guarantee`、`Certified factory`、`We absorb the financial risk first` 等过强表达。
- 当前品类范围过宽，包括 high-voltage、servo、custom OEM 等，不符合第一阶段收窄策略。
- 当前知识库没有按“采购者知识库”结构分类。

处理建议：

- 重写知识库方向。
- 第一阶段优先保留采购风险和质量欺诈内容。
- 删除或改写过强承诺。
- 新增 P0 品类内容：Pump Motors、Fan / HVAC Motors。
- 建立 Service Boundaries 类内容。

## 7. 当前 ChatBox 现状

当前全站 layout 已挂载 `ChatWidget`。

ChatWidget 当前调用外部 Worker：

`https://chinamotor-chat.chinamotor-org.workers.dev`

优点：

- ChatBox 已经存在。
- 流式读取 SSE 已实现。
- UI 基础可用。

问题：

- 不是站内 `/api/chat`。
- 不清楚 Worker 后端是否与当前知识库同步。
- 前端未显示参考页面。
- 没有看到 800 字符计数和输入限制。
- 没有体现新版定位中的“buyer-side knowledge base”。

处理建议：

- 短期先不动 Worker，避免破坏现有功能。
- 后续改版时将 ChatBox 改为采购者知识库助手。
- 增加 800 字符限制、参考页面、服务边界提示。
- 决定是否迁移到站内 API 或继续使用独立 Worker。

## 8. 当前公开功能冲突点

### 8.1 VerifySection

冲突：公开验证供应商证书会把网站带向认证数据库。

建议：第一阶段改为 `Verification Framework`，不做公开公司查询。

### 8.2 ExpertsSection

冲突：国内专家招募不应出现在海外客户主站。

建议：从主导航和首页中移除。如需要，另做私密入口或内部运营工具。

### 8.3 CasesSection

冲突：用户已明确不提具体企业。案例可以保留为匿名场景，但不能出现可识别企业、工厂或客户。

建议：改为 `Common Sourcing Scenarios` 或 `Typical Risk Patterns`。

### 8.4 StandardsSection

可保留，但要重定位。

建议：从“严选认证标准”改为 `Buyer-Side Verification Standards` 或 `Verification Framework`。

## 9. 当前站点与新版目标的差距

| 模块 | 当前状态 | 新版目标 | 差距 |
|---|---|---|---|
| 首页 | 旧方案单页落地页 | 采购者知识库 + 买方服务入口 | 需要重写 |
| 导航 | Protection / Model / Verify / Experts | Sourcing Risks / Categories / Verification / Service / Knowledge Base | 需要重构 |
| 语言 | 英中双语 | 英文-only，中文仅内部 | 需要拆除前台中文 |
| 验证 | 公开证书查询倾向 | 方法论展示，不公开具体企业 | 需要重构 |
| 专家 | 国内招募入口 | 不进入主站 | 需要移除 |
| 案例 | 旧方案案例导向 | 匿名风险场景 | 需要改写 |
| 知识库 | 已有，但偏旧定位 | 采购者知识库 | 需要重写分类 |
| ChatBox | 有基础，但偏旧体系 | 采购者知识库助手 | 需要升级 |

## 10. 第一轮改版优先级建议

### P0：定位和风险表达修正

- 移除或改写所有 `zero risk`、`absolute zero`、`guaranteed` 表达。
- 首页 Hero 改为 buyer-side procurement control。
- 删除前台中文切换入口。
- 暂停公开 Verify 和 Experts 的产品化表达。

### P1：信息架构重构

新增或重写：

- `/sourcing-risks`
- `/categories`
- `/categories/pump-motors`
- `/categories/fan-hvac-motors`
- `/verification-framework`
- `/buyer-side-service`
- `/knowledge-base`

### P2：知识库重构

- 按采购者知识库结构重写 `knowledge-base/*.md`
- 增加 P0 品类内容
- 增加服务边界内容

### P3：ChatBox 升级

- buyer-side knowledge base 定位
- 800 字符限制
- 参考页面
- 服务边界提示
- 根据最终部署策略决定是否迁移 API

## 11. 阶段性结论

当前 chinamotor.org 已经有一个可运行的旧版单页站，但它仍然深受旧 PDF 方案影响。

新版应从“强承诺认证平台”降温为“海外采购者的中国电机采购知识库 + 买方服务入口”。

开发上不需要推翻技术栈，但需要重构内容、导航、页面和知识库。
