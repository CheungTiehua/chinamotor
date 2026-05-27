# 05｜新版网站信息架构草案（内部中文脚手架）

> 本文档用于指导后续英文站改版。它不是最终英文文案。最终网站不提供中文版。

## 1. 网站定位

chinamotor.org 应该是：

**Buyer-Side Knowledge Base and Procurement Control Service for Selected China Motor Categories.**

它不是：

- B2B marketplace
- supplier directory
- motor factory promotion site
- China motor industry promotion site
- public supplier rating database

## 2. 信息架构原则

- 首页先讲采购者痛点，不讲中国制造优势
- 主导航围绕买方决策，不围绕产品目录
- 不展示具体企业
- 不公开供应商名单
- 不承诺 zero risk
- 不提供中文版
- 知识库是主资产，服务是转化入口
- Chinamotor Verified 是验证框架，不是官方认证

## 3. 建议主导航

第一阶段建议主导航：

1. Home
2. Sourcing Risks
3. Motor Categories
4. Verification Framework
5. Buyer-Side Service
6. Knowledge Base
7. Request Assessment

可选二级入口：

- Chinamotor Verified
- FAQ
- Contact

## 4. 首页结构建议

### Section 1：Hero

目标：一句话定调。

建议方向：

**Buyer-side control for sourcing motors from China.**

副标题方向：

We help overseas buyers understand, verify, and control sourcing risks in selected China motor categories — before deposits, mass production, or shipment.

CTA：

- Request a Sourcing Assessment
- Explore Buyer Knowledge Base

### Section 2：Not a marketplace

明确边界：

- We are not a supplier directory
- We do not sell advertising slots
- We do not publish factory rankings
- We work from the buyer side

### Section 3：Why overseas buyers get exposed

讲采购风险：

- lowest quote trap
- sample-to-production inconsistency
- material substitution
- unclear certification claims
- factory accountability gap after shipment

### Section 4：What we help control

服务逻辑：

- requirement review
- supplier screening
- sample verification
- quotation comparison
- production follow-up
- pre-shipment risk control

### Section 5：Selected motor categories

第一阶段只展示：

- Pump Motors
- Fan / HVAC Motors
- Industrial Motors
- Gear Motors
- BLDC Motors（limited scope）

同时明确：

We do not cover every motor category. We focus on categories where sourcing risk can be reasonably verified and controlled.

### Section 6：Chinamotor Verified

定位：

A buyer-side verification framework, not an official certification.

说明：

- supplier capability review
- document review
- sample review
- production consistency checks
- pre-shipment inspection logic

### Section 7：Knowledge Base

展示采购者知识库文章入口。

### Section 8：Request Assessment

转化：

让客户提交需求，进入人工评估。

## 5. 页面规划

### 5.1 /sourcing-risks

目的：教育采购者。

内容：

- The real cost of the lowest quote
- Sample vs mass production risk
- Material substitution
- Certification ambiguity
- Lack of factory accountability

### 5.2 /categories

目的：说明我们为什么不做大而全。

内容：

- Selected categories we can assess
- Categories we handle with caution
- Categories we do not recommend for first-time buyers

### 5.3 /categories/pump-motors

P0 品类页。

### 5.4 /categories/fan-hvac-motors

P0 品类页。

### 5.5 /verification-framework

目的：展示 Chinamotor Verified 的方法论。

注意：

- 不展示具体工厂
- 不展示公开证书查询
- 不替代正式认证

### 5.6 /buyer-side-service

目的：服务转化页。

内容：

- who this is for
- how engagement works
- transparent service model
- what we do
- what we do not do
- request assessment

### 5.7 /knowledge-base

目的：采购者知识库入口。

分类：

- Sourcing Risks
- Supplier Verification
- Sample-to-Production Control
- Motor Categories
- Chinamotor Verified
- Service Boundaries

### 5.8 /request-assessment

目的：转化表单。

字段建议：

- Company name
- Country / region
- Buyer role
- Motor category
- Current sourcing stage
- Estimated annual volume
- Main concern
- Existing supplier or new search
- Message

## 6. 不建议第一阶段做的页面

- /verify 公开证书查询
- /experts 国内专家招募门户
- /suppliers 供应商目录
- /factory-list 工厂列表
- /top-china-motor-manufacturers 十大厂家
- /case-studies 具体客户案例
- /china-motor-industry 中国电机产业宣传页

## 7. AI ChatBox 角色

ChatBox 不是客服机器人，而是采购者知识库助手。

它应该帮助用户：

- understand sourcing risks
- identify category-specific concerns
- prepare sourcing assessment
- understand what Chinamotor Verified means
- understand service boundaries

它不应该：

- recommend specific suppliers
- verify a real company publicly
- quote prices
- guarantee sourcing outcomes
- provide legal, insurance or certification conclusions

## 8. 第一阶段开发建议

建议开发顺序：

1. 先重写首页定位与结构
2. 新增 /sourcing-risks
3. 新增 /categories 与两个 P0 品类页
4. 新增 /verification-framework
5. 新增 /buyer-side-service
6. 重构 /knowledge-base
7. 优化 ChatBox 和知识库
8. 最后再考虑 request assessment 表单

## 9. 阶段性结论

chinamotor.org 的新版结构应该围绕“海外采购者如何控制中国电机采购风险”展开。

知识库建立信任，验证框架建立专业性，买方服务完成转化。
