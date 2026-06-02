"use client";

import { useMemo, useState } from "react";

const content = {
  en: {
    eyebrow: "Request Assessment",
    title: "Ask for a sourcing review before the next purchasing decision.",
    intro:
      "Send the basic project information first. The initial review is used to understand the motor category, application, sourcing stage, and whether the request fits the current review scope.",
    includeTitle: "What to include",
    nextTitle: "What happens next",
    disclaimer:
      "This is not a quotation, formal certification, legal opinion, or guarantee of outcome. It is an intake step for deciding whether a structured sourcing review is appropriate.",
    sendTitle: "Send your request",
    sendText:
      "Complete the fields below. If the server-side email service is configured, the form will submit directly. Otherwise it will prepare a structured email to contact@chinamotor.org.",
    submitLabel: "Submit assessment request",
    submittingLabel: "Submitting...",
    successMessage: "Request submitted. We will review whether it fits the current scope.",
    fallbackMessage: "Direct submission is not configured yet. Your email client will open with a structured request.",
    emailFallback: "Or email us directly:",
    fields: {
      company: "Company name",
      country: "Country or region",
      email: "Contact email",
      category: "Motor category",
      application: "Application",
      stage: "Current sourcing stage",
      targetMarket: "Target market",
      volume: "Estimated volume",
      concern: "Main concern",
      documents: "Existing documents or supplier information",
      notes: "Additional notes",
    },
    placeholders: {
      company: "Company or project name",
      country: "Country / region",
      email: "name@example.com",
      category: "Pump motor, fan / HVAC motor, gear motor, BLDC, etc.",
      application: "Where and how the motor will be used",
      stage: "New search, supplier comparison, sample review, pilot order, mass production...",
      targetMarket: "EU, North America, Middle East, domestic market, etc.",
      volume: "Estimated annual volume or project quantity",
      concern: "Price gap, supplier reliability, sample consistency, certification claim, production risk, shipment evidence...",
      documents: "Datasheets, drawings, quotations, test reports, photos, supplier files...",
      notes: "Any context that helps explain the request",
    },
    requiredNote: "Required fields: company name, country or region, contact email, motor category, application, sourcing stage, and main concern.",
    missingRequired: "Please complete the required fields before submitting.",
    invalidEmail: "Please enter a valid contact email address.",
    requestedInfo: [
      "Company name and country or region",
      "Motor category and application",
      "Current sourcing stage: new search, supplier comparison, sample review, pilot order, or mass production",
      "Target market and any known compliance requirements",
      "Estimated annual volume or project quantity",
      "Main concern: price gap, supplier reliability, sample consistency, certification claim, production risk, or shipment evidence",
      "Existing documents, drawings, datasheets, or supplier quotations if available",
    ],
    nextSteps: [
      "We review whether the request fits the current category scope.",
      "If it fits, we identify the key sourcing questions and evidence needed.",
      "If it falls outside the current scope, we say so rather than forcing the project into the service.",
    ],
  },
  zh: {
    eyebrow: "请求评估",
    title: "在下一次采购决策前，请先请求采购审查。",
    intro:
      "请先发送基础项目信息。初步审查用于了解电机品类、应用、采购阶段，以及该请求是否符合当前审查范围。",
    includeTitle: "需要包含什么",
    nextTitle: "接下来会发生什么",
    disclaimer:
      "这不是报价、正式认证、法律意见或结果担保。它是用于判断结构化采购审查是否适合当前项目的前置步骤。",
    sendTitle: "发送你的请求",
    sendText:
      "请填写下方字段。如果服务端邮件已配置，表单会直接提交；否则会生成一封结构化邮件发送至 contact@chinamotor.org。",
    submitLabel: "提交评估请求",
    submittingLabel: "正在提交...",
    successMessage: "请求已提交。我们会先判断它是否符合当前审查范围。",
    fallbackMessage: "直接提交功能尚未配置。系统将打开邮件客户端并生成结构化请求。",
    emailFallback: "也可以直接发邮件：",
    fields: {
      company: "公司名称",
      country: "国家或地区",
      email: "联系人邮箱",
      category: "电机品类",
      application: "应用场景",
      stage: "当前采购阶段",
      targetMarket: "目标市场",
      volume: "预计数量",
      concern: "主要担忧",
      documents: "已有资料或供应商信息",
      notes: "补充信息",
    },
    placeholders: {
      company: "公司或项目名称",
      country: "国家 / 地区",
      email: "name@example.com",
      category: "泵用电机、风机 / HVAC 电机、齿轮电机、BLDC 等",
      application: "电机将用于哪里、如何使用",
      stage: "新供应商搜索、供应商比较、样品审查、小批试产、批量生产等",
      targetMarket: "欧盟、北美、中东、本地市场等",
      volume: "预计年采购量或项目数量",
      concern: "价格差异、供应商可靠性、样品一致性、认证声明、生产风险、出货证据等",
      documents: "数据表、图纸、报价、测试报告、照片、供应商文件等",
      notes: "任何有助于说明请求的背景信息",
    },
    requiredNote: "必填字段：公司名称、国家或地区、联系人邮箱、电机品类、应用场景、采购阶段和主要担忧。",
    missingRequired: "请先填写必填字段，再提交。",
    invalidEmail: "请输入有效的联系人邮箱。",
    requestedInfo: [
      "公司名称和所在国家或地区",
      "电机品类和应用场景",
      "当前采购阶段：新供应商搜索、供应商比较、样品审查、小批试产或批量生产",
      "目标市场和已知合规要求",
      "预计年采购量或项目数量",
      "主要担忧：价格差异、供应商可靠性、样品一致性、认证声明、生产风险或出货证据",
      "已有文件、图纸、数据表或供应商报价，如有",
    ],
    nextSteps: [
      "我们先判断该请求是否符合当前品类范围。",
      "如果符合，我们会识别关键采购问题和需要补充的证据。",
      "如果超出当前范围，我们会说明原因，而不是强行把项目纳入服务。",
    ],
  },
};

type Locale = keyof typeof content;
type FormKey = keyof typeof content.en.fields;
type FormState = Record<FormKey, string>;

type SubmitStatus = "idle" | "success" | "fallback" | "error";

const initialFormState: FormState = {
  company: "",
  country: "",
  email: "",
  category: "",
  application: "",
  stage: "",
  targetMarket: "",
  volume: "",
  concern: "",
  documents: "",
  notes: "",
};

const requiredFields: FormKey[] = ["company", "country", "email", "category", "application", "stage", "concern"];

function buildEmailBody(form: FormState, labels: Record<FormKey, string>) {
  return Object.entries(form)
    .map(([key, value]) => `${labels[key as FormKey]}: ${value || "-"}`)
    .join("\n");
}

function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="block text-sm font-semibold text-brand-dark mb-2">{label}</span>
      {children}
    </label>
  );
}

export default function RequestAssessmentPageContent({ locale = "en" }: { locale?: Locale }) {
  const t = content[locale];
  const [form, setForm] = useState<FormState>(initialFormState);
  const [showError, setShowError] = useState(false);
  const [showEmailError, setShowEmailError] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<SubmitStatus>("idle");

  const isComplete = requiredFields.every((field) => form[field].trim().length > 0);
  const mailtoHref = useMemo(() => {
    const subject = locale === "zh" ? "采购审查请求" : "Sourcing Assessment Request";
    const body = buildEmailBody(form, t.fields);
    return `mailto:contact@chinamotor.org?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }, [form, locale, t.fields]);

  function updateField(field: FormKey, value: string) {
    setForm((current) => ({ ...current, [field]: value }));
    if (showError) setShowError(false);
    if (showEmailError) setShowEmailError(false);
    if (submitStatus !== "idle") setSubmitStatus("idle");
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!isComplete) {
      setShowError(true);
      return;
    }
    if (!isValidEmail(form.email)) {
      setShowEmailError(true);
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus("idle");

    try {
      const response = await fetch("/api/assessment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, locale }),
      });

      if (response.ok) {
        setSubmitStatus("success");
        setForm(initialFormState);
        return;
      }

      const data = await response.json().catch(() => null);
      if (data?.fallback === "mailto") {
        setSubmitStatus("fallback");
        window.location.href = mailtoHref;
        return;
      }

      setSubmitStatus("error");
    } catch {
      setSubmitStatus("fallback");
      window.location.href = mailtoHref;
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="bg-white pt-28 pb-24">
      <section className="max-w-5xl mx-auto px-6">
        <p className="text-sm font-semibold text-brand-accent mb-4">{t.eyebrow}</p>
        <h1 className="text-4xl md:text-5xl font-bold text-brand-dark mb-6">{t.title}</h1>
        <p className="text-lg text-brand-body leading-relaxed max-w-3xl mb-12">{t.intro}</p>

        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          <article className="rounded-xl border border-gray-200 p-7 shadow-sm">
            <h2 className="text-2xl font-bold text-brand-dark mb-4">{t.includeTitle}</h2>
            <ul className="space-y-3 text-brand-body leading-relaxed">
              {t.requestedInfo.map((item) => (
                <li key={item} className="flex gap-3"><span className="mt-2 h-2 w-2 rounded-full bg-brand-accent shrink-0" /><span>{item}</span></li>
              ))}
            </ul>
          </article>

          <article className="rounded-xl border border-gray-200 p-7 shadow-sm bg-brand-light">
            <h2 className="text-2xl font-bold text-brand-dark mb-4">{t.nextTitle}</h2>
            <ul className="space-y-3 text-brand-body leading-relaxed mb-6">
              {t.nextSteps.map((item) => (
                <li key={item} className="flex gap-3"><span className="mt-2 h-2 w-2 rounded-full bg-brand-accent shrink-0" /><span>{item}</span></li>
              ))}
            </ul>
            <p className="text-sm text-gray-500 leading-relaxed">{t.disclaimer}</p>
          </article>
        </div>

        <section className="rounded-xl bg-brand-dark p-6 md:p-8 text-white">
          <h2 className="text-2xl font-bold mb-3">{t.sendTitle}</h2>
          <p className="text-gray-300 mb-3 max-w-2xl">{t.sendText}</p>
          <p className="text-xs text-gray-400 mb-8">{t.requiredNote}</p>

          <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-5 text-left">
            <Field label={t.fields.company}><input value={form.company} onChange={(event) => updateField("company", event.target.value)} placeholder={t.placeholders.company} className="w-full rounded-lg border border-white/10 bg-white px-4 py-3 text-sm text-brand-dark outline-none focus:border-brand-accent" /></Field>
            <Field label={t.fields.country}><input value={form.country} onChange={(event) => updateField("country", event.target.value)} placeholder={t.placeholders.country} className="w-full rounded-lg border border-white/10 bg-white px-4 py-3 text-sm text-brand-dark outline-none focus:border-brand-accent" /></Field>
            <Field label={t.fields.email}><input type="email" value={form.email} onChange={(event) => updateField("email", event.target.value)} placeholder={t.placeholders.email} className="w-full rounded-lg border border-white/10 bg-white px-4 py-3 text-sm text-brand-dark outline-none focus:border-brand-accent" /></Field>
            <Field label={t.fields.category}><input value={form.category} onChange={(event) => updateField("category", event.target.value)} placeholder={t.placeholders.category} className="w-full rounded-lg border border-white/10 bg-white px-4 py-3 text-sm text-brand-dark outline-none focus:border-brand-accent" /></Field>
            <Field label={t.fields.application}><input value={form.application} onChange={(event) => updateField("application", event.target.value)} placeholder={t.placeholders.application} className="w-full rounded-lg border border-white/10 bg-white px-4 py-3 text-sm text-brand-dark outline-none focus:border-brand-accent" /></Field>
            <Field label={t.fields.stage}><input value={form.stage} onChange={(event) => updateField("stage", event.target.value)} placeholder={t.placeholders.stage} className="w-full rounded-lg border border-white/10 bg-white px-4 py-3 text-sm text-brand-dark outline-none focus:border-brand-accent" /></Field>
            <Field label={t.fields.targetMarket}><input value={form.targetMarket} onChange={(event) => updateField("targetMarket", event.target.value)} placeholder={t.placeholders.targetMarket} className="w-full rounded-lg border border-white/10 bg-white px-4 py-3 text-sm text-brand-dark outline-none focus:border-brand-accent" /></Field>
            <Field label={t.fields.volume}><input value={form.volume} onChange={(event) => updateField("volume", event.target.value)} placeholder={t.placeholders.volume} className="w-full rounded-lg border border-white/10 bg-white px-4 py-3 text-sm text-brand-dark outline-none focus:border-brand-accent" /></Field>
            <Field label={t.fields.concern}><textarea value={form.concern} onChange={(event) => updateField("concern", event.target.value)} placeholder={t.placeholders.concern} rows={4} className="w-full rounded-lg border border-white/10 bg-white px-4 py-3 text-sm text-brand-dark outline-none focus:border-brand-accent" /></Field>
            <Field label={t.fields.documents}><textarea value={form.documents} onChange={(event) => updateField("documents", event.target.value)} placeholder={t.placeholders.documents} rows={4} className="w-full rounded-lg border border-white/10 bg-white px-4 py-3 text-sm text-brand-dark outline-none focus:border-brand-accent" /></Field>
            <div className="md:col-span-2"><Field label={t.fields.notes}><textarea value={form.notes} onChange={(event) => updateField("notes", event.target.value)} placeholder={t.placeholders.notes} rows={4} className="w-full rounded-lg border border-white/10 bg-white px-4 py-3 text-sm text-brand-dark outline-none focus:border-brand-accent" /></Field></div>

            {showError && <p className="md:col-span-2 text-sm text-red-200">{t.missingRequired}</p>}
            {showEmailError && <p className="md:col-span-2 text-sm text-red-200">{t.invalidEmail}</p>}
            {submitStatus === "success" && <p className="md:col-span-2 text-sm text-green-200">{t.successMessage}</p>}
            {submitStatus === "fallback" && <p className="md:col-span-2 text-sm text-amber-100">{t.fallbackMessage}</p>}
            {submitStatus === "error" && <p className="md:col-span-2 text-sm text-red-200">{t.fallbackMessage}</p>}

            <div className="md:col-span-2 flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <button type="submit" disabled={isSubmitting} className="inline-flex bg-brand-accent text-white font-semibold px-8 py-3.5 rounded-lg hover:bg-brand-accent/90 transition-colors text-sm disabled:opacity-60 disabled:cursor-not-allowed">
                {isSubmitting ? t.submittingLabel : t.submitLabel}
              </button>
              <p className="text-sm text-gray-400">
                {t.emailFallback} <a href="mailto:contact@chinamotor.org" className="text-brand-accent hover:underline">contact@chinamotor.org</a>
              </p>
            </div>
          </form>
        </section>
      </section>
    </main>
  );
}
