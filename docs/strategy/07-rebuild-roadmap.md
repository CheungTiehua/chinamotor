# 07｜chinamotor.org 改版路线图（内部中文脚手架）

> 本文档把前面 6 份战略判断转成可执行路线图。原则：先修定位与高风险表达，再改信息架构，再重写知识库，最后升级 ChatBox 和表单。

## 1. 改版总目标

把 chinamotor.org 从旧版“强承诺认证平台 / 供应商验证中心 / 专家网络平台”调整为：

**English-only buyer-side knowledge base and procurement control service for overseas companies sourcing selected motor categories from China.**

中文内部理解：

**海外采购者的中国电机采购知识库 + 买方服务入口 + 自有验证框架。**

## 2. 总体原则

1. 最终网站只面向海外采购者。
2. 不提供中文版，中文仅作为内部脚手架。
3. 不展示任何具体企业、工厂、客户、协会或竞品名称。
4. 不做 B2B 目录、广告站、供应商排名或供应商公开查询。
5. 不承诺 zero risk、absolute protection、guaranteed compensation。
6. 不替代 CE、UL、IEC、ISO 等正式认证。
7. 不做大而全电机站，第一阶段聚焦选定品类。
8. 知识库是信任入口，买方服务是转化路径。

## 3. 阶段划分

## Phase 0：冻结旧方向，保护现有站点

状态：已完成战略文档阶段，但暂未改线上页面。

目标：

- 不直接删除旧站功能。
- 不破坏当前部署。
- 先建立新方向依据。

已完成文档：

- 01-positioning.md
- 02-old-blueprint-review.md
- 03-buyer-knowledge-base.md
- 04-motor-category-screening.md
- 05-site-architecture.md
- 06-current-site-audit.md

## Phase 1：高风险表达修正（P0）

目标：先把最容易造成定位和责任误解的表达降温。

涉及内容：

- Hero 文案
- Protection Section
- Model Section
- Verify Section
- Trust Bar
- Knowledge-base 旧内容
- ChatBox system prompt / worker prompt（如可控）

必须替换或删除的表达：

- Zero-Risk
- absolute zero
- guaranteed compensation
- pre-compensation guaranteed
- Certified Factory
- Verify a Supplier Certificate
- We absorb the financial risk first
- Your cash flow and production line are never at risk

建议替换方向：

| 旧表达 | 新表达 |
|---|---|
| Zero-Risk Protection | Risk-Controlled Procurement Support |
| Pre-Compensation Guarantee | Pre-Agreed Quality Response Framework |
| Certified Factory | Supplier reviewed under a buyer-side framework |
| Verify Supplier Certificate | Understand Our Verification Framework |
| Your risk is absolute zero | We reduce avoidable sourcing risks before commitments are made |

交付物：

- 首页不再出现 zero-risk 类型表达。
- 站点不再给人保险、担保、官方认证机构的错觉。

## Phase 2：移除前台中文入口（P0）

目标：最终站点 English-only。

工作：

- 移除 Navbar 中语言切换按钮。
- 默认英文，不给用户切换中文。
- 中文翻译内容暂可保留在代码中，作为过渡；后续逐步删除或停止使用。
- `docs/strategy` 继续保留中文内部文档。

注意：

- 不要为了“干净”一次性删除所有 i18n 代码，避免引发大范围组件改动。
- 第一阶段只隐藏前台中文入口。

## Phase 3：首页重构（P0）

目标：首页从旧版平台宣传改成海外采购者决策入口。

新首页结构建议：

1. Hero：Buyer-side control for sourcing motors from China
2. Not a marketplace：明确不是供应商目录、不是广告站
3. Common sourcing risks：最低价、样品与量产不一致、材料替换、认证模糊
4. What we help control：需求、供应商、样品、报价、生产、出货前风险
5. Selected categories：Pump Motors、Fan/HVAC Motors，附带 P1 品类
6. Verification Framework：Chinamotor Verified 的方法论，但不公开企业
7. Knowledge Base：采购者知识库入口
8. Request Assessment：申请采购评估

需要删除或改造的旧 Section：

| 当前 Section | 处理 |
|---|---|
| TrustBar | 重写，不展示夸张背书 |
| ParadoxSection | 保留主题，改成采购风险教育 |
| ComparisonSection | 视内容决定是否改成 “buyer-side vs marketplace” |
| ProtectionSection | 重写为 “What We Help Control” |
| ModelSection | 重写为透明服务模型，不承诺固定 3%-5% |
| VerifySection | 改为 Verification Framework |
| StandardsSection | 并入 Verification Framework / Knowledge Base |
| ExpertsSection | 从主站移除 |
| CasesSection | 改为匿名 Risk Scenarios，或暂时移除 |
| AboutSection | 重写为买方立场，不讲中国宣传 |
| ContactSection | 后续改为 Request Assessment |

## Phase 4：新页面结构（P1）

新增或重写页面：

1. `/sourcing-risks`
2. `/categories`
3. `/categories/pump-motors`
4. `/categories/fan-hvac-motors`
5. `/verification-framework`
6. `/buyer-side-service`
7. `/knowledge-base`
8. `/request-assessment`

第一阶段可以先做静态页面，不急着复杂后台。

## Phase 5：品类聚焦（P1）

第一阶段 P0 品类：

1. Pump Motors
2. Fan / HVAC Motors

第二阶段 P1 品类：

1. Standard Industrial Motors
2. Gear Motors
3. Limited-scope BLDC Motors

明确暂缓：

- EV traction motors
- medical motors
- aviation motors
- mining motors
- high-voltage special motors
- explosion-proof motors as a public acquisition category

品类页必须回答：

- Who this category is for
- Common sourcing risks
- What must be verified
- What Chinamotor can help control
- What remains outside our scope
- When to request assessment

## Phase 6：采购者知识库重写（P1）

当前 `knowledge-base/*.md` 需要重构。

保留方向：

- Quality frauds
- Verification checklist
- Sample-to-production consistency
- Supplier verification

需要删除或改写：

- China motor manufacturing landscape as promotional content
- pre-compensation guarantee
- certified factory
- financial risk absorption
- overbroad motor types

第一批建议文章：

1. The Real Cost of the Lowest Motor Quote
2. Why a Good Sample Does Not Guarantee Stable Mass Production
3. How to Verify a Motor Supplier Before Sending a Deposit
4. Sample-to-Production Consistency in Motor Sourcing
5. Pump Motor Sourcing Risks and Verification Points
6. Fan and HVAC Motor Sourcing Risks
7. Standard Industrial Motors: When China Sourcing Makes Sense
8. Gear Motors: Quality Risks Beyond the Gear Ratio
9. What Chinamotor Verified Means and What It Does Not Mean
10. What We Can and Cannot Control in China Motor Sourcing

## Phase 7：ChatBox 升级（P2）

当前 ChatBox 已存在，但需要后续升级为采购者知识库助手。

目标：

- 显示 Buyer-side knowledge base 定位
- 800 字符输入限制
- 参考页面展示
- 服务边界提示
- 不推荐具体供应商
- 不验证真实企业
- 不承诺报价或结果

技术选择待定：

- 继续使用现有外部 Worker
- 或迁移到站内 `/api/chat`

判断标准：

- 哪个更稳定
- 哪个更容易接入 Markdown 知识库
- 哪个更容易部署和维护

## Phase 8：Request Assessment 表单（P2）

第一阶段可以先做静态联系表单或 mailto / simple form。

最终表单字段建议：

- Company name
- Country / region
- Buyer role
- Motor category
- Current sourcing stage
- Estimated annual volume
- Main sourcing concern
- Existing supplier or new supplier search
- Message

不建议第一阶段接复杂 CRM，避免拖慢进度。

## 4. 开发顺序建议

### Sprint 1：降风险 + 英文-only

1. 移除前台中文切换入口
2. 改写 Hero
3. 移除 zero-risk / absolute-zero 表达
4. 将 VerifySection 改为 Verification Framework 预览
5. 隐藏 ExpertsSection

### Sprint 2：首页结构重写

1. 重写首页 section 顺序
2. 改造导航
3. 增加 Selected Categories 区块
4. 增加 Knowledge Base 区块
5. 增加 Request Assessment CTA

### Sprint 3：新增核心页面

1. `/sourcing-risks`
2. `/categories`
3. `/verification-framework`
4. `/buyer-side-service`

### Sprint 4：P0 品类页

1. `/categories/pump-motors`
2. `/categories/fan-hvac-motors`

### Sprint 5：知识库重写

1. 重写 `knowledge-base/*.md`
2. 调整构建脚本是否需要 source/url 字段
3. 检查 AI 知识库引用逻辑

### Sprint 6：ChatBox 升级

1. 输入限制
2. 参考页面
3. 新 prompt
4. 判断外部 Worker 或站内 API

## 5. 暂缓事项

暂缓，不进入第一轮开发：

- 白皮书 PDF
- 公开证书查询
- 供应商数据库
- 专家招募门户
- 具体客户案例
- 工厂评分系统
- 复杂 CRM
- 支付系统
- 会员系统

## 6. 成功标准

第一轮改版成功的标准不是页面多，而是：

- 海外采购者能在 10 秒内明白我们不是 B2B 目录。
- 网站清楚表达 buyer-side position。
- 网站不承诺 zero risk。
- 网站不出现具体企业名称。
- 网站能解释为什么只做 selected categories。
- 网站能让客户理解 Chinamotor Verified 是买方验证框架，不是官方认证。
- 网站能自然引导客户提交 sourcing assessment。

## 7. 下一步

下一步进入 Sprint 1 前，应先完成：

1. 读取当前组件内容。
2. 确认哪些组件可以直接改写，哪些需要新建。
3. 先在代码中完成低风险改造：隐藏中文切换、隐藏 Experts、降温文案。

确认后再动代码。
