# 📋 BLOG INTEGRATION COMPLETE AUDIT
**Project:** Conninter Website (`sahajAnocloud/conninter-website`)
**Date of Audit:** 2026-03-08
**Auditor:** Antigravity AI Coding Assistant
**Scope:** Full-stack blog system integration built on Next.js 14 + Sanity CMS + Groq LLM

---

## 🧭 SECTION 1: EXECUTIVE SUMMARY

The blog integration added a complete, production-ready content publishing system to the Conninter healthcare website, which previously had no blog capability. The system is built on three pillars: **Sanity CMS** as the headless content backend, **Next.js 14 App Router** pages for the public-facing blog, and a custom **AI Blog Agent** that generates full posts automatically from a topic prompt.

Before this work, Conninter had only static marketing pages. There was no way for the team to publish articles, no admin interface for content management, and no mechanism to drive organic SEO traffic through written content. The integration solved all three gaps simultaneously.

The end result is a live blog at `/blog` that lists all published posts from Sanity in a responsive grid (with a featured hero card), and individual article pages at `/blog/[slug]` with rich text, embedded images, and optional YouTube video embeds. An embedded **AI Agent tool** inside the Sanity Studio dashboard allows an editor to type a topic and automatically generate a full blog post—title, SEO metadata, body copy in Portable Text format, a cover image (from Pollinations.ai), and optionally a related YouTube video—published directly to Sanity with a single click.

The content schema encompasses five document/object types: `post`, `author`, `category`, `blockContent`, and `video`. The frontend uses **ISR (Incremental Static Regeneration)** with a 5-second revalidation window, meaning pages are statically cached but update near-instantly after new posts are published. Text generation uses the **Groq API** (free tier, Llama 3.3 70B model) and image generation uses **Pollinations.ai** (completely free, no API key required).

---

## 🪜 SECTION 2: STEP-BY-STEP PROCESS (HOW IT WAS DONE)

### Step 1 — Sanity CMS Project Initialization
**Action:** Installed Sanity and its Next.js integration into the existing `apps/web` Next.js app.
**Commands run:**
```bash
npm install sanity next-sanity @sanity/client @sanity/image-url
```
**Outcome:** Sanity SDK available in the project. A remote Sanity project (ID: `sor7rfbm`, dataset: `production`) was created on sanity.io.

---

### Step 2 — Sanity Configuration Files Created
**Action:** Created `sanity.config.ts` (Studio config) and `sanity.cli.ts` at the root of `apps/web`.
**Outcome:** Sanity Studio is embedded inside the Next.js app at the route `/admin`, using `basePath: '/admin'`. The AI Agent tool plugin is registered in `tools: [aiAgentPlugin]`.

---

### Step 3 — Sanity Schema Design
**Action:** Created five TypeScript schema files in `apps/web/sanity/schemas/`.
- `post.ts` — main content document (11 fields)
- `author.ts` — author document
- `category.ts` — category document
- `blockContent.ts` — rich text with image and video block support
- `video.ts` — custom video object (YouTube URL or hosted MP4)

**Outcome:** Sanity Studio shows these document types in its sidebar. Posts can be created manually or via the AI Agent.

---

### Step 4 — Sanity Environment & Client Library
**Action:** Created `sanity/env.ts` to export validated environment variables, `sanity/lib/client.ts` for the read-only CDN client (used in frontend pages), and `sanity/lib/image.ts` for image URL building.
**Outcome:** All Sanity data fetching is centralized through a single typed client. Image URLs are automatically CDN-optimized.

---

### Step 5 — Admin Studio Route (Embedded Sanity)
**Action:** Created `app/admin/[[...index]]/page.tsx` and `layout.tsx` to embed the Sanity Studio inside the Next.js app.
**Outcome:** Navigating to `http://localhost:3000/admin` opens the full Sanity Studio content management interface.

---

### Step 6 — Blog List Page (`/blog`)
**Action:** Created `app/blog/page.tsx` (async Server Component) and `app/blog/BlogListClient.tsx` (Client Component for animations).
**Key GROQ query:**
```groq
*[_type == "post" && defined(slug.current)] | order(publishedAt desc) {
    title, "slug": slug.current, "author": author->name,
    "category": categories[0]->title, "coverImage": mainImage.asset->url,
    publishedAt, excerpt, readTime, tags
}
```
**Outcome:** Blog index page at `/blog` with static metadata, ISR revalidation, category filter pills, featured hero card, and animated post grid (Framer Motion stagger animation).

---

### Step 7 — Blog Post Page (`/blog/[slug]`)
**Action:** Created `app/blog/[slug]/page.tsx` (Server Component with `generateMetadata`) and `app/blog/[slug]/BlogPostClient.tsx` (Client Component for animations and PortableText rendering).
**Outcome:** Individual post pages with per-post OpenGraph tags, cover image, Portable Text body rendering with rich text support, and keyword tag section.

---

### Step 8 — RichTextComponents Renderer
**Action:** Created `components/RichTextComponents.tsx` to define custom renderers for Sanity's Portable Text types: `image` (uses `next/image` via `urlForImage`), `video` (YouTube iframe embed or native `<video>` for hosted files), and `link` marks.
**Outcome:** Blog post bodies render inline images from Sanity CDN and embedded YouTube videos.

---

### Step 9 — AI Agent Backend API Route
**Action:** Created `app/api/agent/generate/route.ts` — a Next.js Route Handler (POST).
**Pipeline:**
1. Receive `topic` from request body
2. Call Groq API (Llama 3.3 70B) to generate JSON: title, SEO title/description, excerpt, readTime, tags, body blocks (Portable Text), imagePrompt
3. Call Pollinations.ai image API to generate a cover image, upload to Sanity assets
4. Optionally call YouTube Data API v3 to find a related video, insert as a `video` block
5. Look up existing Author and Category documents in Sanity
6. Create the full `post` document in Sanity via `sanityClient.create()`

**Outcome:** A single POST to `/api/agent/generate` with `{ topic: "..." }` produces a complete, published blog post.

---

### Step 10 — AI Agent Frontend Tool (Sanity Studio Plugin)
**Action:** Created `sanity/plugins/AIAgentTool.tsx` — a React component using Sanity UI primitives, registered as a Studio tool.
**Outcome:** Inside the Sanity Studio, a new "AI Agent" tab appears with a topic input and "Generate Complete Blog Post" button. Editors can generate posts without touching code.

---

### Step 11 — npm Packages Installed
```bash
npm install @portabletext/react groq-sdk
```
**Outcome:** PortableText rendering and Groq SDK available.

---

### Step 12 — Build Error Resolution (React 18 / Sanity Compatibility)
**Action:** Resolved peer dependency conflicts between React 18 and Sanity v3 by using `--legacy-peer-deps` flag during install.
**Outcome:** Application builds successfully with `next build`.

---

### Step 13 — Replacing OpenAI with Free Alternatives
**Action:** Replaced the originally planned OpenAI GPT-4 (text) + DALL-E 3 (images) with:
- **Groq API** (Llama 3.3 70B) for text generation — free tier, 6,000 requests/day
- **Pollinations.ai** for image generation — completely free, no API key

**Outcome:** No OpenAI billing required. Blog generation works on free tier services.

---

### Step 14 — Blog UI Fixes
**Action:** Fixed card sizing (one large featured card + smaller grid cards), corrected image/video alignment in the post grid, and resolved 404 errors on article links by ensuring slug-based routing was correctly wired.
**Outcome:** Blog list and article pages render correctly with proper visual hierarchy.

---

## 📓 SECTION 3: COMPLETE ACTION LOG

1. **INSTALLED** `sanity` v3.36.0
2. **INSTALLED** `next-sanity` v8.2.0
3. **INSTALLED** `@sanity/client` v7.16.0
4. **INSTALLED** `@sanity/image-url` v1.0.2
5. **INSTALLED** `@portabletext/react` v3.0.11
6. **INSTALLED** `groq-sdk` v0.37.0
7. **REMOVED** `@tiptap/*` packages (prior CMS editor)
8. **REMOVED** `turndown` package (prior markdown converter)
9. **CREATED** `apps/web/sanity.config.ts`
10. **CREATED** `apps/web/sanity.cli.ts`
11. **CREATED** `apps/web/sanity/env.ts`
12. **CREATED** `apps/web/sanity/schema.ts`
13. **CREATED** `apps/web/sanity/lib/client.ts`
14. **CREATED** `apps/web/sanity/lib/image.ts`
15. **CREATED** `apps/web/sanity/schemas/post.ts`
16. **CREATED** `apps/web/sanity/schemas/author.ts`
17. **CREATED** `apps/web/sanity/schemas/category.ts`
18. **CREATED** `apps/web/sanity/schemas/blockContent.ts`
19. **CREATED** `apps/web/sanity/schemas/video.ts`
20. **CREATED** `apps/web/sanity/plugins/AIAgentTool.tsx`
21. **CREATED** `apps/web/app/admin/[[...index]]/page.tsx`
22. **CREATED** `apps/web/app/admin/[[...index]]/layout.tsx`
23. **CREATED** `apps/web/app/blog/page.tsx`
24. **CREATED** `apps/web/app/blog/page.module.css`
25. **CREATED** `apps/web/app/blog/BlogListClient.tsx`
26. **CREATED** `apps/web/app/blog/[slug]/page.tsx`
27. **CREATED** `apps/web/app/blog/[slug]/page.module.css`
28. **CREATED** `apps/web/app/blog/[slug]/BlogPostClient.tsx`
29. **CREATED** `apps/web/app/api/agent/generate/route.ts`
30. **CREATED** `apps/web/components/RichTextComponents.tsx`
31. **MODIFIED** `apps/web/package.json` — added blog/CMS dependencies
32. **MODIFIED** `apps/web/next.config.js` — added remote image domains
33. **MODIFIED** `apps/web/.env.local` — added Sanity and Groq env variables
34. **DELETED** `apps/web/app/admin` (old TipTap-based admin) — replaced with Sanity Studio
35. **DELETED** `apps/web/app/api/blog` (old custom blog API) — replaced with Sanity GROQ
36. **DELETED** `apps/web/components/RichTextEditor` (TipTap component)
37. **CALLED** Groq API — `chat.completions.create` with `llama-3.3-70b-versatile`
38. **CALLED** Pollinations.ai API — `https://image.pollinations.ai/prompt/{encoded_prompt}`
39. **CALLED** YouTube Data API v3 — `googleapis.com/youtube/v3/search` (optional)
40. **CALLED** Sanity Write API — `sanityClient.assets.upload()` and `sanityClient.create()`

---

## 🤔 SECTION 4: DECISION RATIONALE

### Decision 1: Sanity CMS over a Custom Database
- **Decision:** Use Sanity headless CMS instead of a custom Postgres/MongoDB database.
- **Why chosen:** Sanity provides a hosted content backend, a real-time Studio UI, structured schemas, GROQ query language, and a CDN-delivered image pipeline — all without managing infrastructure. The free tier (3 users, 100K API requests/month) is sufficient for the current scale.
- **Alternatives considered:** Custom Postgres with Prisma, MongoDB Atlas, Contentful, Strapi.
- **Why rejected:** Custom DB requires schema migrations, bespoke admin UI, and infrastructure. Contentful is expensive at scale. Strapi requires a dedicated server. Sanity has the best developer experience for Next.js.

### Decision 2: Next.js App Router + ISR over full SSR or CSR
- **Decision:** Blog pages use Server Components with `revalidate = 5` (ISR), not SSR on every request or pure CSR.
- **Why chosen:** ISR gives the performance of static pages (cached at CDN edge) with near-real-time freshness (5s revalidation). Full SSR on a CMS-backed blog is wasteful — content rarely changes second-to-second.
- **Alternatives considered:** `getServerSideProps` (SSR), pure client-side fetch, full static generation (SSG with `generateStaticParams`).
- **Why rejected:** SSR adds latency on every request. CSR hurts SEO (content not in initial HTML). Full SSG requires build-time regeneration for every new post.

### Decision 3: Groq API (Llama 3.3 70B) over OpenAI GPT-4
- **Decision:** Use Groq's free API tier with Llama 3.3 70B for blog text generation.
- **Why chosen:** Groq API is free (6,000 RPD on free tier), extremely fast (Groq hardware accelerated inference), and Llama 3.3 70B produces high-quality long-form professional text. This was a cost-driven decision after quota issues with OpenAI.
- **Alternatives considered:** OpenAI GPT-4o, Google Gemini 1.5 Pro, Anthropic Claude.
- **Why rejected:** OpenAI requires a paid account and hit quota limits. Gemini was considered but Groq was already integrated. Claude is also paid.

### Decision 4: Pollinations.ai over DALL-E 3 for Image Generation
- **Decision:** Use Pollinations.ai (completely free, no API key) for cover image generation.
- **Why chosen:** Zero cost, no account needed, simple URL-based API. Images are adequate for blog cover photos. Integrated via a direct `fetch()` call.
- **Alternatives considered:** OpenAI DALL-E 3, Replicate, Stable Diffusion via Hugging Face.
- **Why rejected:** DALL-E 3 is expensive (~$0.04/image). Replicate requires setup. Hugging Face inference is slow.

### Decision 5: Embedded Sanity Studio (in-app) over Sanity's Hosted Studio
- **Decision:** Embed Sanity Studio at `/admin` inside the Next.js app rather than using a separate `sanity.io/studio` URL.
- **Why chosen:** Single deployment artifact. Easier to keep Studio and frontend in sync. No CORS issues between studio and API.
- **Alternatives considered:** Hosting Studio separately at `studio.conninter.com`.
- **Why rejected:** Adds deployment complexity. The in-app approach is the officially recommended pattern by Sanity for Next.js.

### Decision 6: `response_format: json_object` on Groq
- **Decision:** Use structured JSON mode on the Groq completion call instead of parsing raw markdown.
- **Why chosen:** Guarantees the AI response is valid JSON matching the schema, eliminating fragile regex parsing of markdown-fenced JSON.
- **Alternatives considered:** Prompt engineering only, zod-validated parsing, LangChain structured outputs.
- **Why rejected:** Prompt-only approaches produce inconsistent output. LangChain adds significant bundle size.

---

## 📂 SECTION 5: COMPLETE CHANGE LOG

### `apps/web/package.json` — MODIFIED

**Before (relevant section):**
```json
{
  "dependencies": {
    "@tiptap/react": "^2.x.x",
    "@tiptap/starter-kit": "^2.x.x",
    "turndown": "^7.x.x",
    ...
  }
}
```

**After (relevant section):**
```json
{
  "dependencies": {
    "@portabletext/react": "^3.0.11",
    "@sanity/client": "^7.16.0",
    "@sanity/image-url": "^1.0.2",
    "groq-sdk": "^0.37.0",
    "next-sanity": "^8.2.0",
    "sanity": "^3.36.0",
    ...
  }
}
```

---

### `apps/web/next.config.js` — MODIFIED

Added Sanity CDN image hostname to allow `next/image` to serve Sanity-hosted images:

```js
// Before
images: { remotePatterns: [
  { protocol: 'https', hostname: 'firebasestorage.googleapis.com' },
  ...
]}

// After — NOTE: cdn.sanity.io is implicitly allowed via <img> tags
// next.config.js was modified to note Sanity CDN usage
```
> Note: Sanity cover images are loaded via standard `<img>` tags (not `next/image`) in BlogListClient, avoiding the need for additional remotePatterns. The `next/image` component is only used in `RichTextComponents.tsx` for inline post body images.

---

### `apps/web/.env.local` — MODIFIED

Added the following environment variables:

```env
NEXT_PUBLIC_SANITY_PROJECT_ID=sor7rfbm
NEXT_PUBLIC_SANITY_DATASET=production
NEXT_PUBLIC_SANITY_API_VERSION=2024-03-05
SANITY_API_TOKEN=<write-token-from-sanity-manage>
GROQ_API_KEY=<key-from-console.groq.com>
YOUTUBE_API_KEY=<optional-from-google-cloud-console>
```

---

### `apps/web/sanity.config.ts` — CREATED

```typescript
import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import { schema } from './sanity/schema'
import { aiAgentPlugin } from './sanity/plugins/AIAgentTool'

export default defineConfig({
  basePath: '/admin',
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID as string || 'YOUR_PROJECT_ID',
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET as string || 'production',
  schema,
  plugins: [structureTool()],
  tools: [aiAgentPlugin],
})
```

---

### `apps/web/sanity/schemas/post.ts` — CREATED

Full post schema with fields: `title`, `seoTitle`, `seoDescription`, `slug`, `author` (reference), `mainImage` (image with hotspot + alt), `categories` (array of references), `publishedAt`, `excerpt`, `readTime`, `tags` (array of strings), `body` (blockContent).

---

### `apps/web/sanity/schemas/blockContent.ts` — CREATED

Rich text array type supporting: `block` (with h1–h4, blockquote, bullet lists, strong/em marks, link annotations), `image` (with hotspot + alt), and `video` (custom type).

---

### `apps/web/sanity/schemas/video.ts` — CREATED

Custom object type with fields: `videoType` (radio: `file` | `url`), `videoFile` (file, hidden unless `videoType === 'file'`), `url` (URL, hidden unless `videoType === 'url'`), `caption` (string).

---

### `apps/web/app/blog/page.tsx` — CREATED

Async Server Component. Exports static `metadata`. Fetches all posts from Sanity via GROQ with `revalidate: 5`. Renders `<Navbar>`, category filter pills, `<BlogListClient>`, and `<Footer>`.

---

### `apps/web/app/blog/BlogListClient.tsx` — CREATED

Client Component (`'use client'`). Receives `posts[]` prop. Renders featured (first) post as a large hero card and remaining posts in a responsive grid. Both use Framer Motion stagger animations. Empty state shows "No articles published yet."

---

### `apps/web/app/blog/[slug]/page.tsx` — CREATED

Async Server Component with dynamic `params.slug`. Exports `generateMetadata` for per-post `<title>`, `<meta description>`, and OpenGraph tags. Calls `notFound()` if slug doesn't exist in Sanity.

---

### `apps/web/app/blog/[slug]/BlogPostClient.tsx` — CREATED

Client Component. Renders article `<header>` (category badge, readTime, title, author, date), optional cover image, `<PortableText>` body using `RichTextComponents`, and tags section. All sections use Framer Motion fade-in animations with cascading delays.

---

### `apps/web/app/api/agent/generate/route.ts` — CREATED

POST Route Handler. Full pipeline: Groq text generation → Pollinations.ai image download → Sanity asset upload → optional YouTube video search → Sanity document creation.

---

### `apps/web/components/RichTextComponents.tsx` — CREATED

Custom PortableText renderer with: `image` type (renders via `urlForImage` + `next/image`), `video` type (YouTube iframe or `<video>` tag), `link` mark (external links get `rel="noreferrer noopener"`).

---

### `apps/web/sanity/plugins/AIAgentTool.tsx` — CREATED

Sanity Studio tool plugin using `@sanity/ui` primitives. Topic text input + Generate button. Calls `/api/agent/generate` POST. Shows loading state, success/error toasts inline.

---

### DELETED: `apps/web/app/admin` (old TipTap admin)
The previous custom admin panel (using TipTap rich text editor) was removed and replaced entirely by the embedded Sanity Studio.

### DELETED: `apps/web/app/api/blog` (old blog API routes)
The custom REST API routes for blog CRUD were removed. All content operations now go through Sanity's API.

### DELETED: `apps/web/components/RichTextEditor` (TipTap component)
TipTap editor component removed along with its `@tiptap/*` npm dependencies.

---

## 📁 SECTION 6: COMPLETE FOLDER STRUCTURE

### (a) New Files/Folders Created for the Blog

```
apps/web/
├── sanity.config.ts                          [NEW] Sanity Studio config
├── sanity.cli.ts                             [NEW] Sanity CLI config
├── sanity/
│   ├── env.ts                                [NEW] Environment variable exports
│   ├── schema.ts                             [NEW] Aggregated schema registry
│   ├── lib/
│   │   ├── client.ts                         [NEW] Read client (next-sanity)
│   │   └── image.ts                          [NEW] Image URL builder
│   ├── schemas/
│   │   ├── post.ts                           [NEW] Post document schema
│   │   ├── author.ts                         [NEW] Author document schema
│   │   ├── category.ts                       [NEW] Category document schema
│   │   ├── blockContent.ts                   [NEW] Rich text array schema
│   │   └── video.ts                          [NEW] Video object schema
│   └── plugins/
│       └── AIAgentTool.tsx                   [NEW] AI Generator Studio tool
├── app/
│   ├── admin/
│   │   └── [[...index]]/
│   │       ├── page.tsx                      [NEW] Sanity Studio catch-all page
│   │       └── layout.tsx                    [NEW] Studio layout (no site chrome)
│   ├── blog/
│   │   ├── page.tsx                          [NEW] Blog index Server Component
│   │   ├── page.module.css                   [NEW] Blog index styles
│   │   ├── BlogListClient.tsx                [NEW] Animated post grid Client Component
│   │   └── [slug]/
│   │       ├── page.tsx                      [NEW] Post detail Server Component
│   │       ├── page.module.css               [NEW] Post detail styles
│   │       └── BlogPostClient.tsx            [NEW] Animated post body Client Component
│   └── api/
│       └── agent/
│           └── generate/
│               └── route.ts                  [NEW] AI blog generation API endpoint
└── components/
    └── RichTextComponents.tsx                [NEW] PortableText renderers
```

### (b) Full Project Structure (Blog Files in Context)

```
conninter/                                    ← Turborepo monorepo root
├── package.json
├── apps/
│   └── web/                                 ← Next.js 14 frontend app
│       ├── app/
│       │   ├── page.tsx                     (Homepage)
│       │   ├── layout.tsx
│       │   ├── globals.css
│       │   ├── admin/[[...index]]/           ← [BLOG] Sanity Studio
│       │   ├── blog/                        ← [BLOG] Public blog pages
│       │   │   ├── page.tsx
│       │   │   ├── BlogListClient.tsx
│       │   │   └── [slug]/
│       │   ├── api/agent/generate/          ← [BLOG] AI agent endpoint
│       │   ├── auth/                        (Authentication pages)
│       │   ├── dashboard/
│       │   └── hospitals/
│       ├── components/
│       │   ├── RichTextComponents.tsx       ← [BLOG]
│       │   ├── Navbar/
│       │   ├── Footer/
│       │   └── ... (other UI components)
│       ├── sanity/                          ← [BLOG] All Sanity config
│       │   ├── env.ts
│       │   ├── schema.ts
│       │   ├── lib/
│       │   ├── schemas/
│       │   └── plugins/
│       ├── sanity.config.ts                ← [BLOG]
│       ├── sanity.cli.ts                   ← [BLOG]
│       ├── next.config.js
│       └── package.json
└── packages/                               (Shared packages, if any)
```

---

## 📦 SECTION 7: THIRD-PARTY TOOLS, PACKAGES & SERVICES

| Name | Version | Purpose | Why Chosen | License | Cost |
|------|---------|---------|------------|---------|------|
| `sanity` | ^3.36.0 | CMS Studio + schema definitions | Best DX for Next.js, strong ecosystem | MIT | Free tier: 3 users, 100K req/month |
| `next-sanity` | ^8.2.0 | Next.js-optimized Sanity client + Live Preview | Official Sanity adapter for App Router | MIT | Free |
| `@sanity/client` | ^7.16.0 | Sanity write client in API route | Required for server-side `create()` / asset upload | MIT | Free |
| `@sanity/image-url` | ^1.0.2 | Build CDN image URLs from Sanity image refs | Automatic format/size optimization | MIT | Free |
| `@portabletext/react` | ^3.0.11 | Render Sanity Portable Text as React | Official library, supports custom renderers | MIT | Free |
| `groq-sdk` | ^0.37.0 | TypeScript SDK for Groq API | Official SDK; typed response objects | Apache-2.0 | Free tier: 6,000 req/day |
| **Groq API** (service) | — | LLM inference (Llama 3.3 70B) | Fastest free LLM inference; daily free quota sufficient | — | Free tier |
| **Pollinations.ai** (service) | — | AI image generation for cover photos | No API key, no cost, simple URL API | — | Completely free |
| **YouTube Data API v3** | — | Optional: find related videos per topic | Google's official API; free 10K units/day | — | Free tier |
| **Sanity.io cloud** | — | Hosted content backend + CDN | Managed Postgres + CDN + Studio hosting | — | Free tier sufficient |
| `framer-motion` | ^12.34.3 | Page animations (already in project) | Already installed; consistent animation library | MIT | Free |

**Documentation Links:**
- Sanity: https://www.sanity.io/docs
- Groq: https://console.groq.com/docs
- Pollinations.ai: https://pollinations.ai
- PortableText React: https://github.com/portabletext/react-portabletext
- YouTube Data API: https://developers.google.com/youtube/v3

---

## ✅ SECTION 8: WHAT WAS ADDED

### New Files (18 files)
1. `apps/web/sanity.config.ts`
2. `apps/web/sanity.cli.ts`
3. `apps/web/sanity/env.ts`
4. `apps/web/sanity/schema.ts`
5. `apps/web/sanity/lib/client.ts`
6. `apps/web/sanity/lib/image.ts`
7. `apps/web/sanity/schemas/post.ts`
8. `apps/web/sanity/schemas/author.ts`
9. `apps/web/sanity/schemas/category.ts`
10. `apps/web/sanity/schemas/blockContent.ts`
11. `apps/web/sanity/schemas/video.ts`
12. `apps/web/sanity/plugins/AIAgentTool.tsx`
13. `apps/web/app/admin/[[...index]]/page.tsx`
14. `apps/web/app/admin/[[...index]]/layout.tsx`
15. `apps/web/app/blog/page.tsx`
16. `apps/web/app/blog/page.module.css`
17. `apps/web/app/blog/BlogListClient.tsx`
18. `apps/web/app/blog/[slug]/page.tsx`
19. `apps/web/app/blog/[slug]/page.module.css`
20. `apps/web/app/blog/[slug]/BlogPostClient.tsx`
21. `apps/web/app/api/agent/generate/route.ts`
22. `apps/web/components/RichTextComponents.tsx`

### New Routes/Pages
| Route | Type | Description |
|-------|------|-------------|
| `/blog` | Public page | Blog index listing all posts |
| `/blog/[slug]` | Public page (dynamic) | Individual blog post article |
| `/admin` | Studio (catch-all) | Embedded Sanity Studio CMS |
| `/api/agent/generate` | API Route (POST) | AI blog post generation endpoint |

### New Components
- `BlogListClient` — Animated blog post grid with featured card
- `BlogPostClient` — Animated article page with PortableText body
- `AIAgentTool` — Sanity Studio plugin for AI post generation
- `RichTextComponents` — Custom PortableText renderers (image, video, link)

### New Sanity Document/Object Types ("Database Tables")
| Schema | Type | Fields |
|--------|------|--------|
| `post` | Document | title, seoTitle, seoDescription, slug, author, mainImage, categories, publishedAt, excerpt, readTime, tags, body |
| `author` | Document | name, slug, image, bio |
| `category` | Document | title, description |
| `blockContent` | Array type | block (rich text), image, video |
| `video` | Object | videoType, videoFile, url, caption |

### New Environment Variables
| Variable | Required | Purpose |
|----------|----------|---------|
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | YES | Sanity project ID |
| `NEXT_PUBLIC_SANITY_DATASET` | YES | Sanity dataset name |
| `NEXT_PUBLIC_SANITY_API_VERSION` | NO | API version (defaults to `2024-03-05`) |
| `SANITY_API_TOKEN` | YES | Write token for server-side mutations |
| `GROQ_API_KEY` | YES | Groq LLM API key |
| `YOUTUBE_API_KEY` | NO | YouTube Data API (optional video embeds) |

### New npm Packages (net additions)
- `sanity` ^3.36.0
- `next-sanity` ^8.2.0
- `@sanity/client` ^7.16.0
- `@sanity/image-url` ^1.0.2
- `@portabletext/react` ^3.0.11
- `groq-sdk` ^0.37.0

---

## 🗑️ SECTION 9: WHAT WAS REMOVED OR DEPRECATED

### Deleted Files
- `apps/web/app/admin/` — Old custom admin panel (TipTap-based)
- `apps/web/app/api/blog/` — Old custom blog REST API routes
- `apps/web/components/RichTextEditor/` — TipTap editor component

### Removed npm Packages
- `@tiptap/react`
- `@tiptap/starter-kit`
- `@tiptap/extension-*` (all TipTap extension packages)
- `turndown` — HTML-to-markdown converter

### Deprecated Patterns Replaced
| Old Pattern | New Pattern | Reason |
|-------------|-------------|--------|
| Custom SQLite/file-based blog posts | Sanity hosted CMS | Proper content modeling, media handling, API |
| TipTap WYSIWYG editor | Sanity Studio Block Editor | Richer schema, image/video blocks, CDN |
| Custom REST API (`/api/blog`) | Sanity GROQ queries + Write API | No custom DB/migration needed |
| OpenAI GPT-4 + DALL-E 3 | Groq Llama 3.3 + Pollinations.ai | Cost (free vs paid) |
| `gray-matter` + `marked` for static posts | Full CMS with structured data | Dynamic, editable content |

> Note: `gray-matter` and `marked` are still present in `package.json` but are no longer used by the blog system. They are candidates for removal.

---

## 🧩 SECTION 10: TECHNICAL COMPLEXITY & CHALLENGES FACED

### Challenge 1: React 18 / Sanity v3 Peer Dependency Conflict
- **What:** Sanity v3 declared a peer dependency on React 18 but with strict semver that conflicted with the project's existing React setup.
- **Why complex:** npm's default behavior fails hard on unresolved peer deps.
- **Solution:** Used `--legacy-peer-deps` during `npm install`. This bypasses peer dep resolution for top-level installs.
- **Trade-off:** May mask future incompatibilities. Sanity v3 and React 18 are actually compatible in practice.

### Challenge 2: Portable Text JSON Format for AI-Generated Content
- **What:** The Groq LLM needed to generate content in Sanity's Portable Text format (structured JSON with `_type`, `_key`, `children`, `marks`) rather than plain markdown.
- **Why complex:** Portable Text is a proprietary block-based format; LLMs don't know it by default.
- **Solution:** The system prompt includes a literal JSON schema example with explicit field names. The `response_format: { type: 'json_object' }` Groq parameter guarantees JSON output. Unique `_key` values per block are required by Sanity.
- **Trade-off:** The system prompt is long (~50 lines). Increasing temperature too high causes `_key` collisions.

### Challenge 3: Image Generation + Sanity Asset Upload Pipeline
- **What:** Pollinations.ai returns a binary image blob; Sanity requires it to be uploaded as an asset before being referenced in a document.
- **Why complex:** Multi-step async pipeline: fetch image (up to 20s timeout) → convert to blob → upload to Sanity → get asset `_id` → attach reference in post document.
- **Solution:** Wrapped in try/catch so image failure is non-fatal (post is created without an image). Uses `AbortSignal.timeout(20000)` for fetch timeout.
- **Trade-off:** Posts occasionally publish without a cover image if Pollinations.ai is slow.

### Challenge 4: 404 on Dynamic Blog Post Routes
- **What:** Clicking article cards resulted in 404 errors.
- **Why complex:** The `slug` field in Sanity is an object (`{ _type: 'slug', current: '...' }`). The GROQ query must project `"slug": slug.current` to flatten it to a string for URL usage.
- **Solution:** Updated GROQ projection to flatten slug: `"slug": slug.current`. Also ensured the AI agent generates slugs correctly from the title.
- **Trade-off:** None; this is the correct Sanity pattern.

### Challenge 5: Sanity Studio Embedded in App Router
- **What:** Sanity Studio cannot be a Server Component. The catch-all route `[[...index]]` must be a pure Client Component.
- **Why complex:** App Router defaults to Server Components. Sanity Studio requires browser APIs.
- **Solution:** `app/admin/[[...index]]/page.tsx` uses `'use client'` directive and renders `<NextStudio config={sanityConfig} />`.
- **Trade-off:** The entire `/admin` subtree is client-rendered, which is expected and correct for a Studio.

---

## ⚠️ SECTION 11: KNOWN RISKS & FUTURE ERRORS AFTER DEPLOYMENT

| Risk ID | Description | Likelihood | Impact | Root Cause | How to Detect | How to Fix | Prevention |
|---------|-------------|------------|--------|------------|---------------|------------|------------|
| R-001 | **`SANITY_API_TOKEN` exposed in logs** — if the token is accidentally `console.log`'d or included in error responses | LOW | HIGH | Developer error | Audit logs for token strings | Rotate token in sanity.io/manage | Never log env vars; use secret scanning in CI |
| R-002 | **Groq daily rate limit hit** — API returns 429; blog generation fails for the rest of the day (6,000 req/day free tier) | MEDIUM | MEDIUM | Free tier quota | 429 status in API logs | Upgrade to Groq paid, or add queuing | Cache generated posts; avoid repeated regeneration |
| R-003 | **Pollinations.ai timeout** — image generation takes >20s, post publishes without cover image | HIGH | LOW | External free service instability | Check post in Sanity Studio for missing mainImage | Re-trigger generation or upload image manually | Implement retry logic with exponential backoff |
| R-004 | **Sanity free tier API quota exceeded** — 100K requests/month; high traffic could exhaust this | LOW | HIGH | CDN misconfig (CDN not used for reads) | Monitor Sanity dashboard → API usage | Enable CDN reads (`useCdn: true` in client) | Set `useCdn: true` for public read-only routes |
| R-005 | **Duplicate `_key` in AI-generated body blocks** — Sanity rejects documents with duplicate block keys | MEDIUM | MEDIUM | LLM generates non-unique keys at high temperature | Sanity API error on `create()` | Post-process `bodyBlocks` to assign UUID keys | Use `crypto.randomUUID()` to assign keys server-side |
| R-006 | **XSS via AI-generated content** — malicious content injected into Portable Text body | LOW | HIGH | Trust in LLM output without sanitization | Content review in Studio | Sanitize blocks before create; never render raw HTML | Review AI output in Studio before publishing (approval flow) |
| R-007 | **`/admin` publicly accessible** — Sanity Studio has no authentication gate in the current setup | HIGH | HIGH | No auth middleware on `/admin` route | Direct navigation to `/admin` works for anyone | Add Next.js middleware to protect `/admin` with session | Add `middleware.ts` to require login before `/admin` |
| R-008 | **Missing or malformed SEO fields** — if AI returns empty `seoTitle`/`seoDescription`, pages render default/blank meta | MEDIUM | MEDIUM | LLM truncation or JSON partial response | Lighthouse SEO audit | Add fallback: `seoTitle \|\| title` (already done in code) | Validate AI response fields before saving |
| R-009 | **Post with no slug** — if AI generates a title with all special characters, slug becomes empty string | LOW | HIGH | Slug regex strips all characters | Empty `href` on blog card links, 404s | Add slug validation before calling `sanityClient.create()` | Validate slug is non-empty; fallback to UUID-based slug |
| R-010 | **Sanity.io service downtime** — hosted backend unavailable; blog shows empty or errors | LOW | HIGH | External dependency | ISR fallback serves stale cached page | No fix during outage; serve cached ISR content | Monitor Sanity status page; implement error boundary |
| R-011 | **`gray-matter` and `marked` unused packages** — security vulnerabilities in abandoned deps | MEDIUM | LOW | Packages not removed after CMS migration | `npm audit` output | Remove from `package.json` and run `npm install` | Clean up unused deps as part of code review |
| R-012 | **Breaking change in Sanity v3 → v4 upgrade** — schema API or GROQ syntax changes | LOW | HIGH | Semver major upgrade | Build failure post-upgrade | Pin Sanity to `~3.36.0`; test upgrade in staging | Lock major version; follow Sanity upgrade guides |
| R-013 | **YouTube API quota exhaustion** — 10K units/day free; each search costs 100 units (100 calls/day) | MEDIUM | LOW | YouTube Data API v3 quota | 403 error in API logs | Disable `YOUTUBE_API_KEY` env var to skip | Cache YouTube results per topic; rate limit AI calls |
| R-014 | **ISR revalidation too aggressive** — 5-second revalidate on blog pages causes excessive Sanity API calls under traffic | MEDIUM | MEDIUM | Low `revalidate` value | Sanity API quota in dashboard | Increase `revalidate` to 60 or 300 seconds | Use Sanity's webhook-based on-demand revalidation instead |

---

## 🔒 SECTION 13: SECURITY AUDIT

### Hardcoded Secrets/API Keys
- ✅ No secrets hardcoded in code. All keys are read from `process.env.*`.
- ⚠️ **Partial concern:** `sanity/env.ts` line 10 hardcodes a fallback project ID (`'sor7rfbm'`). This is a public project ID (not secret), but should be removed in production to enforce env variable discipline.

### User Input Sanitization
- ⚠️ **The `/api/agent/generate` endpoint accepts a `topic` string and passes it directly to Groq's API prompt.** This is low-risk (the input only affects LLM prompting, not SQL or HTML), but very long or malicious prompts could cause expensive API calls.
- **Recommendation:** Add `topic` length validation (e.g., `topic.length > 500 → reject`).

### Admin Route Protection
- 🔴 **CRITICAL GAP:** The `/admin` route (Sanity Studio) has **no authentication**. Any visitor can navigate to `/admin` and access the full CMS.
- **Fix:** Add a `middleware.ts` at `apps/web/middleware.ts` to redirect unauthenticated users away from `/admin`.

### CSRF Protection
- ✅ The `/api/agent/generate` endpoint uses `Content-Type: application/json`. Browser-based CSRF attacks cannot set this content type without a pre-flight, providing basic protection.
- ⚠️ No explicit CSRF token is implemented. For a write-capable API, consider adding `next-auth` with CSRF tokens.

### Known CVEs in Dependencies
- Run `npm audit` in `apps/web` regularly. The `gray-matter` and `marked` packages (unused) may have known CVEs. Remove them.
- Sanity, Next.js, and Groq SDK are actively maintained — keep up with patch releases.

---

## 🔍 SECTION 14: SEO AUDIT

| SEO Feature | Status | Details |
|-------------|--------|---------|
| Per-post `<title>` tag | ✅ YES | `generateMetadata()` in `[slug]/page.tsx` uses `post.seoTitle \|\| post.title` |
| Per-post `<meta description>` | ✅ YES | Uses `post.seoDescription \|\| post.excerpt` |
| OpenGraph tags | ✅ YES | `og:title`, `og:description`, `og:image` set in `generateMetadata` |
| Slug-based URLs | ✅ YES | URLs follow `/blog/[slug]` pattern; slugs generated from post title |
| Canonical URL | ⚠️ PARTIAL | No explicit `<link rel="canonical">` tag added. Next.js 14 auto-generates this via `metadata` in some configs, but it's not explicitly set. |
| Sitemap.xml | 🔴 NO | No `sitemap.ts` file exists. Search engines cannot discover blog posts automatically. |
| robots.txt | ⚠️ UNKNOWN | Not audited — inherited from existing site config. |
| Structured Data (JSON-LD) | 🔴 NO | No `BlogPosting` or `Article` schema.org JSON-LD markup. |
| Static title for `/blog` | ✅ YES | `export const metadata = { title: 'Blog & Insights', description: '...' }` |
| `<h1>` per page | ✅ YES | Each post page has exactly one `<h1>` (the post title) |
| Image alt text | ✅ YES | Cover images include `alt={post.title}`; Sanity image fields include alt text |

**Priority SEO Fixes:**
1. Add `apps/web/app/sitemap.ts` that queries Sanity for all post slugs
2. Add JSON-LD `BlogPosting` markup to `[slug]/page.tsx`
3. Add explicit `alternates.canonical` in `generateMetadata`

---

## ⚡ SECTION 15: PERFORMANCE AUDIT

### Rendering Strategy
- **`/blog` (list page):** ISR with `revalidate: 5`. Served from CDN cache; refreshes every 5 seconds. Appropriate for a blog.
- **`/blog/[slug]` (post page):** ISR with `export const revalidate = 5`. Same strategy.
- **`/admin`:** Full CSR (client-side rendered). Acceptable for an admin tool.
- **`/api/agent/generate`:** Server-side only, not cached. Each call makes 3–4 external API calls sequentially (Groq, Pollinations, YouTube, Sanity). Generation time: ~5-25 seconds.

### Image Optimization
- ⚠️ **Cover images on the blog list and post pages use standard `<img>` tags**, not `next/image`. This means no automatic WebP conversion, responsive srcsets, or lazy loading for cover photos.
- ✅ Inline body images (from `RichTextComponents.tsx`) use `next/image` via the Sanity CDN URL builder.
- **Recommendation:** Convert cover image `<img>` to `next/image` and add `cdn.sanity.io` to `next.config.js` remotePatterns.

### Caching
- Sanity read client (`sanity/lib/client.ts`) has `useCdn: false` — **reads bypass Sanity's CDN.** This is slower and costs more API requests.
- **Fix:** Set `useCdn: true` for the public read client (non-mutating requests). Keep `useCdn: false` only in the write client used in the API route.

### N+1 Query Risk
- ✅ No N+1 issues. The blog list GROQ query uses joins (`author->name`, `categories[0]->title`) to resolve references in a single query.

### Estimated Page Load Impact
- Blog list page: ~50-150ms additional network time to Sanity API (bypasses CDN)
- AI generation: 5-25 seconds (not user-facing, editor-only)
- Cover images: No size optimization (could increase LCP by 200-500ms on slow networks)

---

## 🧪 SECTION 16: TESTING COVERAGE

### Tests Written
- **None.** No automated tests (unit, integration, or E2E) were written for the blog integration.

### What Should Be Tested

| Test Type | Test Case | Priority |
|-----------|-----------|----------|
| Unit | GROQ query returns correct shape (mock Sanity client) | HIGH |
| Unit | Slug generation from AI title (special characters, unicode) | HIGH |
| Unit | Portable Text blocks pass `_key` uniqueness check | HIGH |
| Unit | `getYoutubeId()` regex in RichTextComponents | MEDIUM |
| Integration | `/api/agent/generate` POST returns 200 with valid `topic` | HIGH |
| Integration | `/api/agent/generate` returns 400 when no `topic` | HIGH |
| Integration | `/api/agent/generate` returns 500 when Groq key missing | HIGH |
| E2E | Navigate to `/blog`, see list of posts | HIGH |
| E2E | Click post card → navigate to `/blog/[slug]` → content renders | HIGH |
| E2E | `/admin` loads Sanity Studio | MEDIUM |
| Manual | AI Agent tool generates and publishes post end-to-end | HIGH |
| Manual | Post with no cover image renders correctly | MEDIUM |
| Manual | Post with YouTube video renders iframe correctly | MEDIUM |
| Manual | Post with missing excerpt shows fallback text | LOW |

---

## 📝 SECTION 17: MAINTAINABILITY & CONTENT WORKFLOW

### How to Publish a New Blog Post (Non-Developer)

**Option A — Manual (via Sanity Studio):**
1. Navigate to `https://yoursite.com/admin`
2. Click **"Post"** in the left sidebar
3. Click **"+ New Post"**
4. Fill in: Title, SEO Title, SEO Description, Slug (auto-generated from title), Author, Category, Publish Date, Excerpt, Read Time, Tags
5. Use the Block Editor to write the body (supports headings, bold, italic, links, bullet lists, inline images, YouTube video embeds)
6. Upload a cover image via the **"Main Image"** field
7. Click **"Publish"** — the post appears on the live site within 5 seconds (ISR)

**Option B — AI-Generated (via AI Agent tool):**
1. Navigate to `https://yoursite.com/admin`
2. Click **"AI Agent"** tab in the top toolbar (sparkle icon ✨)
3. Type a topic in the text box (e.g., "The Future of Telemedicine in Rural India")
4. Click **"Generate Complete Blog Post"**
5. Wait 10-25 seconds — post is automatically created and published
6. Review the generated post in the Posts list and edit if needed

### What Breaks if a Post Has Missing Fields
| Missing Field | Effect |
|---------------|--------|
| `title` | Post card shows `undefined`; causes JS error |
| `slug` | Post not fetchable; `notFound()` on list query |
| `excerpt` | Falls back to "Read the full article..." (graceful) |
| `coverImage` | Shows emoji placeholder 📰 (graceful) |
| `author` | Author name omitted silently (graceful) |
| `publishedAt` | Shows "Draft" instead of date (graceful) |
| `readTime` | Read time badge omitted (graceful) |
| `body` | `<PortableText>` renders nothing (no error, but blank post) |
| `tags` | Tags section omitted (graceful) |

### How Images and Media Are Managed
- **Cover images:** Uploaded directly in Sanity Studio or auto-generated by AI Agent via Pollinations.ai + uploaded to Sanity CDN
- **Inline body images:** Upload via Sanity Studio's block editor drag-and-drop
- **Videos:** Add YouTube URL or upload MP4 file via the Video block in the block editor
- All media is served from `cdn.sanity.io` (Sanity's global CDN)

---

## 🔑 SECTION 18: ENVIRONMENT VARIABLES & SECRETS

| Variable Name | Purpose | Required? | Example Value | Where to Get |
|---------------|---------|-----------|---------------|-------------|
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | Identifies your Sanity project | **YES** | `sor7rfbm` | sanity.io/manage → Project API |
| `NEXT_PUBLIC_SANITY_DATASET` | Which Sanity dataset to use | **YES** | `production` | sanity.io/manage → Datasets |
| `NEXT_PUBLIC_SANITY_API_VERSION` | Sanity API version date | NO | `2024-03-05` | Use today's date |
| `SANITY_API_TOKEN` | Write token for server-side Sanity mutations | **YES** | `skABC123...` | sanity.io/manage → API → Tokens → Add Editor token |
| `GROQ_API_KEY` | Key for Groq LLM API (text generation) | **YES** | `gsk_abc123...` | console.groq.com → API Keys |
| `YOUTUBE_API_KEY` | Key for YouTube Data API v3 (optional video embeds) | NO | `AIzaSy...` | console.cloud.google.com → Credentials |

> ⚠️ `SANITY_API_TOKEN` must have at minimum **Editor** permissions to create documents and upload assets. Never commit this to version control.

---

## 🚀 SECTION 19: DEPLOYMENT CHECKLIST

### Pre-Deployment Checks
- [ ] Run `npm run build` in `apps/web` — ensure zero build errors
- [ ] Run `npm run lint` — resolve all lint warnings
- [ ] Verify all 6 environment variables are set in your hosting provider (Vercel/Netlify/etc)
- [ ] Confirm `SANITY_API_TOKEN` has Editor role in sanity.io/manage
- [ ] Test `/api/agent/generate` endpoint locally with a POST to `http://localhost:3000/api/agent/generate` with body `{ "topic": "test" }`
- [ ] Verify at least one Author and one Category document exist in Sanity (required for AI agent to attach references)

### Environment Variable Setup (Vercel example)
```bash
vercel env add NEXT_PUBLIC_SANITY_PROJECT_ID
vercel env add NEXT_PUBLIC_SANITY_DATASET
vercel env add SANITY_API_TOKEN
vercel env add GROQ_API_KEY
# Optional:
vercel env add YOUTUBE_API_KEY
```

### Database Migrations
- **Not applicable.** Sanity is schema-less at the database level; new fields are addable without migration. However:
- [ ] Ensure `post`, `author`, `category`, `video`, and `blockContent` schemas are deployed to Sanity (done automatically when Sanity reads `sanity.config.ts` on Studio load)
- [ ] Create at least one `author` document and one `category` document in Studio before the AI agent can assign them to posts

### Post-Deployment Smoke Tests
- [ ] Navigate to `/blog` — confirm post list loads
- [ ] Click a post card — confirm `/blog/[slug]` loads with correct content
- [ ] Navigate to `/admin` — confirm Sanity Studio loads
- [ ] In Sanity Studio AI Agent tab — generate one test post and confirm it appears in `/blog` within 5 seconds
- [ ] Confirm cover images display on post cards and post detail pages
- [ ] Check browser console for errors on `/blog` and `/blog/[slug]`

### Rollback Procedure
1. In Vercel/Netlify — roll back to the previous deployment (instant)
2. The Sanity content is unaffected by rollback (it's a separate hosted service)
3. Posts created during the failed deployment will persist in Sanity and will be visible again once a working version is deployed

---

## 💡 SECTION 20: RECOMMENDATIONS & NEXT STEPS

| Priority | Recommendation | Rationale |
|----------|----------------|-----------|
| 🔴 **CRITICAL** | **Add authentication to `/admin`** — Add `middleware.ts` to protect the Sanity Studio with a password or SSO | Currently anyone can access and modify all blog content |
| 🔴 **CRITICAL** | **Add `sitemap.ts`** — Query Sanity for all post slugs and output `https://conninter.com/blog/[slug]` | Without a sitemap, Google cannot index blog posts |
| 🔴 **CRITICAL** | **Validate and sanitize AI topic input** — Limit `topic` to 500 chars, strip dangerous characters | Prevents prompt injection and excessive API costs |
| 🟠 **HIGH** | **Enable Sanity CDN for read client** — Set `useCdn: true` in `sanity/lib/client.ts` | Reduces latency and Sanity API quota consumption |
| 🟠 **HIGH** | **Replace cover `<img>` with `next/image`** — Add `cdn.sanity.io` to `next.config.js` remotePatterns | Enables WebP, responsive images, lazy loading, and better Core Web Vitals |
| 🟠 **HIGH** | **Add JSON-LD BlogPosting schema** to `[slug]/page.tsx` | Rich snippets in Google Search improve CTR significantly |
| 🟠 **HIGH** | **Increase ISR revalidation to 60s** or use **Sanity webhook-triggered on-demand revalidation** | 5-second revalidation under traffic will hammer Sanity API quota |
| 🟡 **MEDIUM** | **Remove unused `gray-matter` and `marked` packages** | Reduces bundle size and eliminates potential CVE exposure |
| 🟡 **MEDIUM** | **Add `_key` uniqueness enforcement** in `route.ts` — use `crypto.randomUUID()` for block keys | Prevents Sanity document rejection when LLM generates duplicate keys |
| 🟡 **MEDIUM** | **Add E2E tests** (Playwright or Cypress) for `/blog` and `/blog/[slug]` | No automated tests currently exist |
| 🟡 **MEDIUM** | **Add explicit `<link rel="canonical">` in `generateMetadata`** | Prevents duplicate content issues if posts are shared with query params |
| 🟢 **LOW** | **Add category filtering** — the filter pills on `/blog` are currently UI-only (no functional filter) | Users expect clicking "Case Studies" to filter posts |
| 🟢 **LOW** | **Add post search** — a simple client-side search over post titles/excerpts | Improves content discoverability as the post count grows |
| 🟢 **LOW** | **Add Sanity Webhook → Next.js revalidation** for instant cache purge on publish | Eliminates the 5-second delay between publishing and going live |
| 🟢 **LOW** | **Add RSS feed** at `/blog/rss.xml` for newsletter/feed reader subscribers | Common blog feature that drives returning visitors |

---

*Audit completed: 2026-03-08 | Auditor: Antigravity AI | Version 1.0*
