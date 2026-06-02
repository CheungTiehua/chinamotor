import { NextResponse } from "next/server";

type AssessmentPayload = {
  locale?: "en" | "zh";
  company?: string;
  country?: string;
  email?: string;
  category?: string;
  application?: string;
  stage?: string;
  targetMarket?: string;
  volume?: string;
  concern?: string;
  documents?: string;
  notes?: string;
};

const fieldLabels = {
  en: {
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
  zh: {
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
};

const fieldOrder: Array<keyof typeof fieldLabels.en> = [
  "company",
  "country",
  "email",
  "category",
  "application",
  "stage",
  "targetMarket",
  "volume",
  "concern",
  "documents",
  "notes",
];

const requiredFields: Array<keyof AssessmentPayload> = [
  "company",
  "country",
  "email",
  "category",
  "application",
  "stage",
  "concern",
];

function clean(value: unknown) {
  return typeof value === "string" ? value.trim().slice(0, 4000) : "";
}

function isEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function buildText(payload: AssessmentPayload) {
  const locale = payload.locale === "zh" ? "zh" : "en";
  const labels = fieldLabels[locale];

  return fieldOrder
    .map((field) => `${labels[field]}: ${clean(payload[field]) || "-"}`)
    .join("\n");
}

function buildHtml(payload: AssessmentPayload) {
  const locale = payload.locale === "zh" ? "zh" : "en";
  const labels = fieldLabels[locale];
  const escapeHtml = (value: string) =>
    value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/\n/g, "<br />");

  const rows = fieldOrder
    .map((field) => {
      const value = clean(payload[field]) || "-";
      return `<tr><td style="padding:8px 12px;border:1px solid #ddd;font-weight:bold;vertical-align:top;">${escapeHtml(labels[field])}</td><td style="padding:8px 12px;border:1px solid #ddd;vertical-align:top;">${escapeHtml(value)}</td></tr>`;
    })
    .join("");

  return `<table style="border-collapse:collapse;font-family:Arial,sans-serif;font-size:14px;">${rows}</table>`;
}

export async function POST(request: Request) {
  let payload: AssessmentPayload;

  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const normalized: AssessmentPayload = {
    locale: payload.locale === "zh" ? "zh" : "en",
    company: clean(payload.company),
    country: clean(payload.country),
    email: clean(payload.email),
    category: clean(payload.category),
    application: clean(payload.application),
    stage: clean(payload.stage),
    targetMarket: clean(payload.targetMarket),
    volume: clean(payload.volume),
    concern: clean(payload.concern),
    documents: clean(payload.documents),
    notes: clean(payload.notes),
  };

  const missing = requiredFields.filter((field) => !clean(normalized[field]));
  if (missing.length > 0) {
    return NextResponse.json({ error: "Missing required fields.", missing }, { status: 400 });
  }

  if (!isEmail(normalized.email || "")) {
    return NextResponse.json({ error: "Invalid email address." }, { status: 400 });
  }

  const resendApiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.ASSESSMENT_TO_EMAIL || "contact@chinamotor.org";
  const fromEmail = process.env.ASSESSMENT_FROM_EMAIL;

  if (!resendApiKey || !fromEmail) {
    return NextResponse.json(
      {
        error: "Assessment email service is not configured.",
        fallback: "mailto",
      },
      { status: 503 },
    );
  }

  const subject = normalized.locale === "zh" ? "采购审查请求" : "Sourcing Assessment Request";
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${resendApiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: fromEmail,
      to: [toEmail],
      reply_to: normalized.email,
      subject: `${subject} - ${normalized.company}`,
      text: buildText(normalized),
      html: buildHtml(normalized),
    }),
  });

  if (!response.ok) {
    return NextResponse.json(
      {
        error: "Email service rejected the request.",
        fallback: "mailto",
      },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}
