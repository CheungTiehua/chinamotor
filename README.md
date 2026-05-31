# chinamotor.org

`chinamotor.org` is a public English website for China motor sourcing review. It is not a supplier directory, factory marketplace, certification body, or purchasing guarantee service.

The site presents a procurement knowledge base and a sourcing assessment entry point for selected motor categories. The goal is to help overseas buyers organize supplier information, sample-to-production consistency questions, production evidence, and shipment-stage risk before a purchasing decision is made.

## Current positioning

- Public-facing language: English.
- Hidden Chinese version: `/zh`.
- The Chinese version is not a public Chinese market site and should not be linked from the English navigation.
- The Chinese version exists for internal review, explanation, and approval communication.
- When English content is updated, the matching Chinese explanation page should be reviewed and updated in the same maintenance pass.

## Domain and deployment

- Domain: `chinamotor.org`.
- Registrar: Alibaba Cloud.
- Current deployment/DNS edge: Cloudflare.
- The project includes a Cloudflare build command through OpenNext.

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

## Chinese hidden site rule

The Chinese route is available at:

```text
/zh
```

Rules:

1. Do not add a public EN/ZH switcher to the English site.
2. Do not add `/zh` to the public English navigation.
3. Keep `/zh` marked as no-index.
4. When English content or service positioning changes, update the Chinese internal explanation in the same pass.
5. Chinese pages should explain the same service logic and boundaries, not create a separate Chinese commercial offer.

## Service boundary

The site should keep the following boundary clear:

- It may explain sourcing risks and evidence requirements.
- It may collect assessment requests.
- It should not recommend specific suppliers as a public claim.
- It should not claim to provide formal certification.
- It should not provide legal advice.
- It should not guarantee purchasing outcomes.

## Useful scripts

```bash
npm run dev       # Start local development server on port 4080
npm run build     # Generate buyer KB and build Next.js
npm run cf-build  # Build for Cloudflare via OpenNext
npm run lint      # Run Next lint
```
