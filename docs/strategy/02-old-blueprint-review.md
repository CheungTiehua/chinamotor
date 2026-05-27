# 02｜旧规划文档复盘：保留 / 修改 / 删除清单（内部中文脚手架）

> 复盘对象：`chinamotor.org 官方平台一期全面建设与落地执行方案 CM-PROPOSAL-2026-V1`。
>
> 结论：旧方案有战略价值，但不能原样执行。它的核心骨架可保留，表达方式、商业承诺、公开功能和技术路线需要重构。

## 1. 总体判断

旧方案的底层方向是对的：

- 不做传统 B2B 跨境贸易网站
- 不做简单中介平台
- 强调买方代理
- 强调透明服务费
- 强调品质管控
- 强调验证体系
- 强调现场工程师网络

但旧方案的问题也明显：

- 公开承诺过满，例如 “Zero-Risk” 和 “absolute zero”
- 过度平台化，容易变成供应商查询中心
- 多处提及具体企业和客户，不符合新原则
- 过度强调中国机电出海，容易变成中国电机宣传站
- 技术路线已过时，目前项目已经是 Next.js + OpenNext Cloudflare，不再采用 WordPress + Elementor

## 2. 必须保留的战略资产

### 2.1 买方代理逻辑

保留。

旧方案中的“100% Transparent Buyer’s Agent”方向有价值，但应避免绝对化表述。

新版表达：

- Transparent buyer-side sourcing service
- Buyer-side procurement control
- We work for the buyer, not for supplier promotion

### 2.2 透明服务费

保留。

这是区别于传统 trading company 的关键。

但不应承诺永远固定 3%-5%，应表达为：

- transparent service fee
- project-based or retainer-based engagement
- no hidden supplier markup under disclosed service scope

### 2.3 品控与验证框架

保留。

旧方案的质量验证、现场检查、样品与量产一致性控制，是 chinamotor 的核心价值。

新版应将其归入：

- Verification Framework
- Sample-to-production consistency control
- Pre-shipment risk control
- Supplier capability assessment

### 2.4 工程师网络

保留为长期能力，但第一阶段不公开夸张表达。

旧方案中的“分布式众包师傅网络”可以改写为：

- Independent field verification network
- Local technical inspection support
- Category-specific field checks

不使用“铁血”“无限追偿”“行业通报”等公开话术。

### 2.5 Chinamotor Certified / Verified

保留概念，但改名和定位要谨慎。

推荐使用：

**Chinamotor Verified**

不建议第一阶段使用 “Certified” 作为主词，因为它容易被理解为官方认证或法定认证。

## 3. 必须修改的内容

### 3.1 “Zero-Risk Pre-Compensation Protection”

必须修改。

问题：

- 法律风险高
- 商业承诺过满
- 海外买家可能反而不信
- 与真实服务边界不匹配

新版表达：

- Risk-controlled procurement support
- Pre-agreed quality response framework
- Buyer-side issue response protocol
- Defined responsibility framework

### 3.2 “Your risk is absolute zero”

必须删除或彻底改写。

新版表达：

- We reduce avoidable sourcing risks before purchase commitments are made.
- We help buyers identify, verify, and control the risks that are usually invisible in cross-border motor sourcing.

### 3.3 “首席采购官 / 品控官 / 跨国信用保险人”

需要降温。

内部可以理解，但公开英文不宜这样写。

新版表达：

- buyer-side sourcing and verification partner
- procurement control partner
- field verification support for overseas buyers

### 3.4 供应商查询中心

旧方案中的 `/verify` 功能不应原样上线。

原因：

- 会把网站变成供应商数据库
- 会诱导用户按工厂名称检索
- 会产生法律和商业责任
- 与“不展示具体企业”原则冲突

新版建议：

- 第一阶段改为 `Verification Framework`
- 只展示验证方法、流程、状态类型和样例逻辑
- 不公开具体公司、证书号、工厂名、星级和检查日期
- 未来如确有必要，可做 private client verification portal，不作为公开主功能

### 3.5 专家招募门户

不放在主站。

如果需要，可做独立内部入口或私密表单，不进入英文主导航。

### 3.6 服务案例

旧方案建议展示脱敏案例片段，但仍提及具体海外客户名称。

新版原则：

- 不展示具体企业名
- 可以展示匿名场景
- 用 “A European automation equipment buyer” 这类泛化描述
- 不写可反查身份的细节

## 4. 必须删除或暂缓的内容

### 4.1 具体企业名称

删除。

最终网站不出现具体工厂、客户、协会或竞品名称。

### 4.2 工厂星级评分公开展示

暂缓。

这会把站点做成认证/评级平台，责任过重。

### 4.3 公开证书数据库

暂缓。

未来如果做，必须是客户权限内查询，不应开放给全网。

### 4.4 前置代偿法律协议 PDF

暂缓。

可以先用“quality response framework”作为服务说明，不公开法律协议草案。

### 4.5 WordPress / Elementor 技术路线

删除。

当前项目已经采用 Next.js + OpenNext Cloudflare，继续沿用现有技术栈。

## 5. 新版可继承的信息架构元素

旧方案中的栏目树：

- Home
- Model
- Verify
- Standards
- Experts

新版应改为：

- Home
- Buyer Knowledge Base
- Sourcing Risks
- Selected Motor Categories
- Verification Framework
- Chinamotor Verified
- Buyer-Side Sourcing Service
- Request Assessment

## 6. 公开网站表达边界

最终英文站应坚持：

- 不宣传中国电机产业
- 不列供应商
- 不展示工厂名单
- 不做竞品攻击
- 不承诺绝对无风险
- 不替代正式认证
- 不做法律、保险或担保机构姿态

## 7. 可转化为正式英文内容的旧文案方向

旧文案中 “The Hidden Cost of the Lowest Price Trap” 可以保留作为概念，但要改写。

新版方向：

**The real cost of the lowest quote often appears after production starts.**

重点应放在：

- parameter mismatch
- material substitution
- insulation class ambiguity
- bearing quality uncertainty
- sample-to-production inconsistency
- lack of accountability after shipment

## 8. 阶段性结论

旧 PDF 是战略灵感来源，不是执行蓝图。

接下来应基于新原则重写：

1. 商业定位
2. 服务边界
3. 知识库结构
4. 品类筛选
5. 英文站信息架构

等这些确认后，再进入代码开发。
