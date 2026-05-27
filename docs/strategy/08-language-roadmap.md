# 08｜语言路线图（内部中文脚手架）

> 本文档修正此前“English-only”的过窄表述。chinamotor.org 当前阶段以英文为主，但长期应是面向海外采购者的多语言国际站。中文只作为内部脚手架，不作为公开产品语言。

## 1. 核心原则

当前阶段：英文主界面。

长期方向：多语言国际站。

明确排除：中文前台。

中文保留用途：

- 内部战略讨论
- 页面逻辑审阅
- 文案意图说明
- 项目管理
- 给中文使用者理解英文文案背后的商业含义

中文不用于：

- 公开导航
- 公开页面
- 用户可切换语言
- SEO 目标语言
- 对外获客内容

## 2. 第一阶段语言

第一阶段只做英文公开站。

原因：

- 先验证定位和商业逻辑
- 先确定采购者知识库框架
- 先筛选目标品类
- 避免在方向未稳时复制多语言内容

## 3. 长期目标语言

长期建议支持：

### 欧洲

- English
- Italian
- French
- German
- Spanish
- Portuguese

### 拉美

- Latin American Spanish
- Brazilian Portuguese

### 中东

- Arabic
- Turkish 可作为候选

### 东南亚

- Indonesian
- Vietnamese
- Thai
- Malay

### 非洲

非洲不存在单一“非洲西班牙语”或“非洲葡萄牙语”产品语言标准，但可根据目标市场考虑：

- Portuguese for Angola / Mozambique context
- French for Francophone Africa
- English for Anglophone Africa
- Arabic for North Africa
- Spanish only在赤道几内亚等少数市场有意义，优先级较低

## 4. 翻译原则

不能依赖机器翻译直接上线。

Google Translate、DeepL 或其他机器翻译可用于辅助初稿，但不能作为最终文案。

原因：

- 采购风险、认证边界、责任限制等表达必须精准
- 不同市场对 buyer-side、certification、verification、guarantee、agent 等词的理解不同
- 机器翻译容易把“验证框架”误译成“官方认证”
- 机器翻译容易把“风险控制”误译成“风险担保”

## 5. 多语言内容生产方式

推荐流程：

1. 中文内部脚手架说明商业意图
2. 英文主文案成稿
3. 目标语言按英文逻辑本地化
4. 对关键法律/商业边界词做人工校对
5. 每个语言版本保留统一的服务边界

## 6. 技术架构要求

后续技术改造应保留多语言空间：

- 不把所有文案永久硬编码为单一语言
- 第一阶段可硬编码英文以快速止血
- 第二阶段应规划 locale-based routes，例如 `/en/`、`/it/`、`/fr/`、`/de/`、`/es/`、`/es-latam/`、`/pt/`、`/pt-br/`
- 中文可保留在 `docs/strategy` 或内部 CMS 字段，不进入公开路由

## 7. AI ChatBox 语言策略

当前阶段：英文优先。

长期：ChatBox 应能识别用户语言，并使用对应语言回答。

但必须遵守：

- 不推荐具体供应商
- 不承诺 zero risk
- 不替代正式认证
- 不给法律或保险结论
- 不公开具体企业信息

## 8. 阶段性结论

chinamotor.org 不是 English-only。

准确表达是：

**English-first now, multilingual later, no public Chinese frontend.**

中文是内部脚手架，应继续保留，以便项目决策和文案审阅，但不进入公开产品界面。
