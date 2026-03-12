import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import Groq from 'groq-sdk';
import { writeClient } from '../../../../sanity/lib/client';
export async function POST(req: Request) {
    try {
        const { topic } = await req.json();

        if (!topic || topic.length > 2000) {
            return NextResponse.json({
                error: 'Topic must be between 1 and 2000 characters.',
                code: 'TOPIC_INVALID_LENGTH'
            }, { status: 400 });
        }

        const cleanTopic = topic.trim().replace(/<[^>]*>?/gm, '');

        if (!process.env.GROQ_API_KEY) {
            return NextResponse.json({ error: 'GROQ_API_KEY is not configured in .env.local' }, { status: 500 });
        }
        if (!process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || !process.env.NEXT_PUBLIC_SANITY_DATASET || !process.env.SANITY_API_TOKEN) {
            return NextResponse.json({ error: 'Sanity credentials are missing in .env.local' }, { status: 500 });
        }

        const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

        // ── 1. Generate blog text via Groq (Llama 3.3 70B) ──────────────────
        const jsonSchemaInstruction = `

Return ONLY a valid JSON object — no markdown fences, no extra text — matching this exact schema:
{
  "title": "A catchy, SEO-friendly title",
  "seoTitle": "SEO title under 60 characters",
  "seoDescription": "Compelling meta description under 160 characters",
  "excerpt": "A 2-3 sentence summary of the post",
  "readTime": "X min read",
  "tags": ["tag1", "tag2", "tag3", "tag4"],
  "bodyBlocks": [
    { "_type": "block", "style": "normal", "_key": "k1", "markDefs": [], "children": [{ "_type": "span", "_key": "k1s", "marks": [], "text": "Intro paragraph..." }] },
    { "_type": "block", "style": "h2",     "_key": "k2", "markDefs": [], "children": [{ "_type": "span", "_key": "k2s", "marks": [], "text": "Section heading..." }] },
    { "_type": "block", "style": "normal", "_key": "k3", "markDefs": [], "children": [{ "_type": "span", "_key": "k3s", "marks": [], "text": "Body paragraph..." }] },
    { "_type": "block", "style": "h2",     "_key": "k4", "markDefs": [], "children": [{ "_type": "span", "_key": "k4s", "marks": [], "text": "Another heading..." }] },
    { "_type": "block", "style": "normal", "listItem": "bullet", "level": 1, "_key": "k5", "markDefs": [], "children": [{ "_type": "span", "_key": "k5s", "marks": [], "text": "A bulleted list item..." }] },
    { "_type": "block", "style": "normal", "listItem": "bullet", "level": 1, "_key": "k6", "markDefs": [], "children": [{ "_type": "span", "_key": "k6s", "marks": [], "text": "Another bulleted list item..." }] },
    { "_type": "block", "style": "normal", "_key": "k7", "markDefs": [], "children": [{ "_type": "span", "_key": "k7s", "marks": [], "text": "Closing paragraph..." }] }
  ],
  "imagePrompt": "A detailed cinematic image-generation prompt: corporate healthcare tech style, no text in image"
}`;

        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        let aiContent: any = {};
        try {
            const completion = await groq.chat.completions.create({
                model: 'llama-3.3-70b-versatile',
                messages: [
                    {
                        role: "system",
                        content: `You are the Lead Medical Editor for Conninter, a high-end healthcare tech consultancy. 
      Your writing style MUST follow these rules:
      1. TONE: Professional, empathetic, and authoritative.
      2. STRUCTURE: Start with a 'Key Takeaways' bulleted list. Use H2 and H3 headers.
      3. READABILITY: Keep paragraphs under 3 sentences. Use bullet points for lists.
      4. SEO: Incorporate the primary keyword naturally in the first 100 words.
      5. SAFETY: Always end with a medical disclaimer stating this is not professional medical advice.
      6. FORMAT: Output the body content as a valid Sanity Portable Text JSON array.` + jsonSchemaInstruction
                    },
                    {
                        role: "user",
                        content: `Topic: ${topic}` // This is where your copy-pasted prompt from the previous step goes
                    }
                ],
                response_format: { type: 'json_object' },
                temperature: 0.7,
            });

            const raw = completion.choices[0]?.message?.content ?? '{}';
            aiContent = JSON.parse(raw);
        } catch (llmError: unknown) {
            console.error('Groq Error:', llmError);
            const msg = llmError instanceof Error ? llmError.message : 'Groq generation failed.';
            return NextResponse.json({ error: msg }, { status: 500 });
        }

        // ── 2. Generate cover image via Pollinations.ai (free, no key) ───────
        let mainImageAsset = null;
        try {
            const seed = Math.floor(Math.random() * 1000000);
            const encodedPrompt = encodeURIComponent(
                aiContent.imagePrompt ?? `Professional corporate healthcare technology looking at data, minimalist: ${cleanTopic}`
            );
            // Added explicit seed and model=flux to increase reliability and quality of image generation
            const imgUrl = `https://image.pollinations.ai/prompt/${encodedPrompt}?width=1200&height=675&nologo=true&seed=${seed}&model=flux`;

            console.log("Fetching image from:", imgUrl);
            const imgFetch = await fetch(imgUrl, { signal: AbortSignal.timeout(30000) });

            if (imgFetch.ok) {
                const blob = await imgFetch.blob();
                console.log("Image fetched, uploading to Sanity... Size:", blob.size);
                mainImageAsset = await writeClient.assets.upload('image', blob, {
                    filename: `${cleanTopic.replace(/[^a-z0-9]/gi, '_').toLowerCase()}_cover.jpg`,
                });
                console.log("Image uploaded successfully with ID:", mainImageAsset._id);
            } else {
                console.error("Pollinations.ai failed with status:", imgFetch.status, await imgFetch.text());
            }
        } catch (imgErr: unknown) {
            console.error('Image generation/upload completely failed:', imgErr);
        }

        // ── 3. Parse and Sanitize the Portable Text ───────────────────────────
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const finalBodyBlocks = (aiContent.bodyBlocks ?? []).map((block: any) => {
            // Failsafe: if the LLM hallucinated _type: "listItem" inside children, force it to be a span
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            const sanitizedChildren = (block.children ?? []).map((child: any) => {
                if (child._type === 'listItem') {
                    return { ...child, _type: 'span', marks: child.marks || [], _key: crypto.randomUUID() };
                }
                return { ...child, _key: crypto.randomUUID() };
            });

            return {
                ...block,
                _key: crypto.randomUUID(),
                children: sanitizedChildren
            };
        });

        if (process.env.YOUTUBE_API_KEY) {
            try {
                const ytRes = await fetch(
                    `https://www.googleapis.com/youtube/v3/search?part=snippet&maxResults=1&q=${encodeURIComponent(cleanTopic + ' healthcare')}&type=video&key=${process.env.YOUTUBE_API_KEY}`
                );
                const ytData = await ytRes.json();
                if (ytData.items?.length > 0) {
                    finalBodyBlocks.splice(2, 0, {
                        _type: 'video', videoType: 'url',
                        url: `https://www.youtube.com/watch?v=${ytData.items[0].id.videoId}`,
                        caption: 'Related video automatically curated by AI.',
                    });
                }
            } catch (ytErr: unknown) {
                console.warn('YouTube fetch skipped:', ytErr);
            }
        }

        // ── 4. Look up existing Author & Category ─────────────────────────────
        const author = await writeClient.fetch(`*[_type=="author"][0]{_id}`);
        const category = await writeClient.fetch(`*[_type=="category"][0]{_id}`);

        // ── 5. Build & save Sanity document ───────────────────────────────────
        const slug = (aiContent.title ?? cleanTopic)
            .toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');

        const doc = {
            _type: 'post',
            title: aiContent.title,
            seoTitle: aiContent.seoTitle,
            seoDescription: aiContent.seoDescription,
            slug: { _type: 'slug', current: slug },
            publishedAt: new Date().toISOString(),
            excerpt: aiContent.excerpt,
            readTime: aiContent.readTime,
            tags: aiContent.tags,
            body: finalBodyBlocks,
            ...(mainImageAsset && {
                mainImage: {
                    _type: 'image',
                    asset: { _type: 'reference', _ref: mainImageAsset._id },
                    alt: aiContent.title,
                },
            }),
            ...(author && { author: { _type: 'reference', _ref: author._id } }),
            ...(category && { categories: [{ _key: crypto.randomUUID(), _type: 'reference', _ref: category._id }] }),
        };

        const created = await writeClient.create(doc);

        // Instantly clear the cache for the blog page so the new post shows up immediately
        revalidatePath('/blog');
        revalidatePath('/');

        return NextResponse.json({ success: true, post: created });

    } catch (error: unknown) {
        console.error('Agent API Error:', error);
        const msg = error instanceof Error ? error.message : 'Internal Server Error';
        return NextResponse.json({ error: msg }, { status: 500 });
    }
}
