import Link from "next/link";

const content = {
  en: {
    eyebrow: "Privacy Notice",
    title: "Privacy Notice",
    updated: "Last updated: May 2026",
    intro:
      "This notice explains how chinamotor.org handles information submitted through the website, including sourcing assessment requests and email communication.",
    sections: [
      {
        title: "Information we collect",
        paragraphs: [
          "When you request a sourcing assessment, you may provide company name, country or region, contact email, motor category, application details, sourcing stage, target market, expected volume, main concern, existing supplier or document information, and additional notes.",
          "If you contact us by email, we receive the information included in your message and any attachments you choose to send.",
        ],
      },
      {
        title: "How we use the information",
        paragraphs: [
          "We use the information to understand the request, decide whether it fits the current review scope, respond to your inquiry, and organize the evidence needed for a sourcing review.",
          "We do not use submitted sourcing information to create public supplier rankings, public factory listings, or named customer case studies.",
        ],
      },
      {
        title: "Confidentiality and sharing",
        paragraphs: [
          "We do not sell submitted information. We do not publicly disclose customer names, supplier names, supplier files, or project details without permission.",
          "Information may be shared only when needed to operate the service, comply with legal obligations, or communicate with the person or organization that submitted the request.",
        ],
      },
      {
        title: "Email and form handling",
        paragraphs: [
          "The assessment form may prepare a structured email or submit information through a configured server-side email service. Email delivery and routing may involve third-party infrastructure such as Cloudflare Email Routing or an email service provider.",
          "Do not submit highly sensitive trade secrets, regulated technical data, or confidential files unless a separate agreement or review scope has been discussed.",
        ],
      },
      {
        title: "Retention and deletion",
        paragraphs: [
          "We keep submitted information only as long as needed for inquiry review, communication, service delivery, or reasonable business records.",
          "You may request deletion of submitted information by emailing contact@chinamotor.org. Some records may need to be retained where legally or operationally required.",
        ],
      },
      {
        title: "Contact",
        paragraphs: [
          "For privacy-related questions or deletion requests, email contact@chinamotor.org.",
        ],
      },
    ],
    backLabel: "Back to Request Assessment",
    backHref: "/request-assessment",
  },
  zh: {
    eyebrow: "隐私说明",
    title: "隐私说明",
    updated: "最后更新：2026 年 5 月",
    intro:
      "本说明解释 chinamotor.org 如何处理通过网站提交的信息，包括采购审查请求和邮件沟通内容。",
    sections: [
      {
        title: "我们收集的信息",
        paragraphs: [
          "当你请求采购审查时，可能会提供公司名称、国家或地区、联系人邮箱、电机品类、应用信息、采购阶段、目标市场、预计数量、主要担忧、已有供应商或文件信息，以及补充说明。",
          "如果你通过邮件联系我们，我们会收到邮件正文以及你选择发送的附件。",
        ],
      },
      {
        title: "我们如何使用这些信息",
        paragraphs: [
          "我们使用这些信息来理解请求、判断是否符合当前审查范围、回复询问，并整理采购审查所需的证据。",
          "我们不会使用提交的采购信息创建公开供应商排名、公开工厂列表或具名客户案例。",
        ],
      },
      {
        title: "保密和共享",
        paragraphs: [
          "我们不会出售提交的信息。未经许可，我们不会公开披露客户名称、供应商名称、供应商文件或项目细节。",
          "只有在运营服务、履行法律义务，或与提交请求的个人或组织沟通时，才可能在必要范围内使用或共享信息。",
        ],
      },
      {
        title: "邮件和表单处理",
        paragraphs: [
          "评估表单可能会生成结构化邮件，也可能通过已配置的服务端邮件服务提交信息。邮件投递和路由可能涉及 Cloudflare Email Routing 或邮件服务提供商等第三方基础设施。",
          "除非已经另行讨论协议或审查范围，否则请不要提交高度敏感的商业机密、受监管技术资料或保密文件。",
        ],
      },
      {
        title: "保留和删除",
        paragraphs: [
          "我们只会在询问审查、沟通、服务交付或合理业务记录所需期间保留提交的信息。",
          "你可以通过 contact@chinamotor.org 请求删除已提交信息。部分记录可能因法律或运营需要而需要保留。",
        ],
      },
      {
        title: "联系",
        paragraphs: ["如有隐私相关问题或删除请求，请发送邮件至 contact@chinamotor.org。"],
      },
    ],
    backLabel: "返回请求评估",
    backHref: "/zh/request-assessment",
  },
};

type Locale = keyof typeof content;

export default function PrivacyPageContent({ locale = "en" }: { locale?: Locale }) {
  const t = content[locale];

  return (
    <main className="bg-white pt-28 pb-24">
      <section className="max-w-4xl mx-auto px-6">
        <p className="text-sm font-semibold text-brand-accent mb-4">{t.eyebrow}</p>
        <h1 className="text-4xl md:text-5xl font-bold text-brand-dark mb-4">{t.title}</h1>
        <p className="text-sm text-gray-500 mb-8">{t.updated}</p>
        <p className="text-lg text-brand-body leading-relaxed mb-12">{t.intro}</p>

        <div className="space-y-10">
          {t.sections.map((section) => (
            <section key={section.title} className="border-t border-gray-200 pt-8">
              <h2 className="text-2xl font-bold text-brand-dark mb-4">{section.title}</h2>
              <div className="space-y-4 text-brand-body leading-relaxed">
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </section>
          ))}
        </div>

        <div className="mt-12">
          <Link href={t.backHref} className="inline-flex bg-brand-accent text-white font-semibold px-8 py-3.5 rounded-lg hover:bg-brand-accent/90 transition-colors text-sm">
            {t.backLabel}
          </Link>
        </div>
      </section>
    </main>
  );
}
