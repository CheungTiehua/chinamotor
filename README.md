# chinamotor.org

`chinamotor.org` is a public English website for China motor sourcing review. It is not a supplier directory, factory marketplace, certification body, or purchasing guarantee service.

The site presents a procurement knowledge base and a sourcing assessment entry point for selected motor categories. The goal is to help overseas buyers organize supplier information, sample-to-production consistency questions, production evidence, and shipment-stage risk before a purchasing decision is made.

## Current positioning

- Public-facing language: English.
- Full Chinese mirror: `/zh`.
- The Chinese mirror must match the English site in structure and service logic.
- The Chinese mirror is not linked from the English navigation and does not need a public EN/ZH switcher.
- When English content is updated, the corresponding Chinese mirror page should be updated in the same maintenance pass.

## Domain and deployment

- Domain: `chinamotor.org`.
- Registrar: Alibaba Cloud.
- Current deployment/DNS edge: Cloudflare.
- The project includes a Cloudflare build command through OpenNext.

The main site is statically exported. The knowledge base is generated during the build, while the separate Cloudflare Worker provides the optional chat service.

## Tech stack

- Next.js
- React
- TypeScript
- Tailwind CSS
- OpenNext for Cloudflare deployment

## Local development

```bash
npm install
npm run dev
```

The local development server runs on port `4080`.

## Build

```bash
npm run build
```

The build process runs `scripts/build-kb.js` before `next build`. The script reads Markdown files from `buyer-knowledge-base/` and generates `src/lib/rag/kb-embedded.ts`.

For Cloudflare/OpenNext build:

```bash
npm run cf-build
```

The separate chat Worker is in `worker/`. For local Worker development, copy `worker/.dev.vars.example` to `worker/.dev.vars` and add the required secrets. Do not commit `.dev.vars`. For production, set the same values as Cloudflare Worker secrets (for example, `wrangler secret put DEEPSEEK_API_KEY` from `worker/`).

## Knowledge base maintenance

Buyer-facing knowledge files live in:

```text
buyer-knowledge-base/
```

Generated RAG content lives in:

```text
src/lib/rag/kb-embedded.ts
```

Do not manually edit `src/lib/rag/kb-embedded.ts`. Update the Markdown source files and rebuild.

The older `knowledge-base/` concept is not the current buyer-side content source unless intentionally revived.

## Chinese mirror rule

The Chinese mirror is available at:

```text
/zh
```

Rules:

1. Do not add a public EN/ZH switcher to the English site.
2. Do not add `/zh` to the public English navigation.
3. Keep `/zh` marked as no-index unless the publication strategy changes.
4. Keep the Chinese mirror structurally aligned with the English site.
5. When English content or service positioning changes, update the corresponding Chinese page in the same pass.
6. Chinese pages should express the same service logic and boundaries, not create a separate offer.

Current mirrored routes:

```text
/zh
/zh/sourcing-risks
/zh/categories
/zh/categories/pump-motors
/zh/categories/fan-hvac-motors
/zh/verification-framework
/zh/knowledge-base
/zh/request-assessment
/zh/privacy
```

## Page maintenance checklist

Before changing public page content or structure, check this list:

1. If a public English route is added, add the matching `/zh` route in the same change.
2. If an English page structure changes, update the shared page component instead of editing English and Chinese pages separately.
3. If English copy changes, update the Chinese copy in the same shared component or the same maintenance pass.
4. Keep the English navigation free of a public language switcher unless the publication strategy changes.
5. Keep `/zh` excluded from the public sitemap and marked no-index unless the publication strategy changes.
6. After deployment, verify both the English URL and its `/zh` mirror URL.

Preferred implementation pattern:

```text
src/components/pages/*PageContent.tsx
```

Use shared page content components with `locale="en"` and `locale="zh"` wherever practical. Avoid building a separate Chinese page with a different structure.

## Assessment intake form

The assessment request page should collect structured project information, but the first production version should avoid unnecessary backend complexity.

Recommended v1:

- Company name
- Country or region
- Contact email
- Motor category
- Application
- Current sourcing stage
- Target market
- Estimated volume
- Main concern
- Existing documents or supplier information
- Additional notes

The static form generates a structured email to `contact@chinamotor.org`. Do not add server-side email sending unless the site is intentionally moved to a dynamic runtime and its deployment instructions are updated.

## Privacy notice

The public privacy page is `/privacy`. The Chinese mirror is `/zh/privacy` and should remain no-index with the rest of `/zh`.

The assessment form must keep a visible privacy notice link before submission. If intake fields change, review the privacy notice in the same pass.

## Service boundary

The site should keep the following boundary clear:

- It may explain sourcing risks and evidence requirements.
- It may collect assessment requests.
- It should not recommend specific suppliers as a public claim.
- It should not claim to provide formal certification.
- It should not provide legal advice.
- It should not guarantee purchasing outcomes.

## Technical freeze checklist

Before returning to business work, verify:

- Cloudflare deployment succeeds.
- English pages open without Chinese navigation leakage.
- `/zh` mirror pages open without falling back to English routes.
- `/request-assessment` and `/zh/request-assessment` validate required fields.
- Assessment form fallback opens a structured email to `contact@chinamotor.org` when server-side email is not configured.
- `/privacy` and `/zh/privacy` open correctly.
- Footer privacy links point to the correct language route.
- `robots.txt` disallows `/zh` and `sitemap.xml` excludes `/zh` routes.

## Useful scripts

```bash
npm run dev       # Start local development server on port 4080
npm run build     # Generate buyer KB and build Next.js
npm run cf-build  # Build for Cloudflare via OpenNext
npm run lint      # Run Next lint
```
