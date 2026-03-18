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

        // ── 2. Select a curated healthcare image (100% Reliable & Free) ──────
        let mainImageAsset = null;
        try {
            const curatedImages = [
                "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=1200&h=675", // Hospital hallway
                "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=1200&h=675", // Medical research
                "https://images.unsplash.com/photo-1505751172177-51ad18610432?auto=format&fit=crop&q=80&w=1200&h=675", // Doctor desk
                "https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?auto=format&fit=crop&q=80&w=1200&h=675", // Stethoscope
                "https://images.unsplash.com/photo-1576091160550-2173bdd99602?auto=format&fit=crop&q=80&w=1200&h=675", // Doctors consulting
                "https://images.unsplash.com/photo-1581595220892-b0739db3ba8c?auto=format&fit=crop&q=80&w=1200&h=675", // Medical tech
                "https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&q=80&w=1200&h=675", // Lab work
                "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=1200&h=675", // Modern clinic
                "https://images.unsplash.com/photo-1530497610245-94d3c16cda28?auto=format&fit=crop&q=80&w=1200&h=675", // Healthcare digital
                "https://images.unsplash.com/photo-1586773860418-d37222d8fce2?auto=format&fit=crop&q=80&w=1200&h=675", // Surgery room
                "https://images.unsplash.com/photo-1527613426441-4da17471b66d?auto=format&fit=crop&q=80&w=1200&h=675", // Nursing care
                "https://images.unsplash.com/photo-1584362924245-483a345954f9?auto=format&fit=crop&q=80&w=1200&h=675", // Medicine bottles
                "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=1200&h=675", // Blood pressure
                "https://images.unsplash.com/photo-1631217816660-ad442ad56830?auto=format&fit=crop&q=80&w=1200&h=675", // Telemedicine
                "https://images.unsplash.com/photo-1666214280557-f1b002271df0?auto=format&fit=crop&q=80&w=1200&h=675", // Healthcare AI visualization
                "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=1200&h=675", // High-tech scanner
                "https://images.unsplash.com/photo-1504813184591-01592fd03cfd?auto=format&fit=crop&q=80&w=1200&h=675", // Hospital patient care
                "https://images.unsplash.com/photo-1551601651-2a8555f1a136?auto=format&fit=crop&q=80&w=1200&h=675", // Futuristic operating room
                "https://images.unsplash.com/photo-1559757175-5700dde675bc?auto=format&fit=crop&q=80&w=1200&h=675", // DNA/Genomics
                "https://images.unsplash.com/photo-1511174511562-5f7f18b874f8?auto=format&fit=crop&q=80&w=1200&h=675", // Microscope/Research
            ];

            // Stable hashing to pick the same image for the same topic
            let hash = 0;
            for (let i = 0; i < cleanTopic.length; i++) {
                hash = ((hash << 5) - hash) + cleanTopic.charCodeAt(i);
                hash |= 0; 
            }
            const index = Math.abs(hash) % curatedImages.length;
            const imgUrl = curatedImages[index];

            console.log("Using curated healthcare image for topic:", cleanTopic, "URL:", imgUrl);
            const imgFetch = await fetch(imgUrl, { signal: AbortSignal.timeout(10000) });

            if (imgFetch.ok) {
                const blob = await imgFetch.blob();
                console.log("Curated image fetched, uploading to Sanity... Size:", blob.size);
                mainImageAsset = await writeClient.assets.upload('image', blob, {
                    filename: `${cleanTopic.replace(/[^a-z0-9]/gi, '_').toLowerCase()}_cover.jpg`,
                });
                console.log("Curated image uploaded successfully with ID:", mainImageAsset._id);
            } else {
                console.error("Failed to fetch curated image from Unsplash:", imgFetch.status);
            }
        } catch (imgErr: unknown) {
            console.error('Curated image generation/upload failed:', imgErr);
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

        // ── 4. Fetch Authors & Categories for Metadata Review ────────────────
        const authors = await writeClient.fetch(`*[_type=="author"]{_id, name} | order(name asc)`);
        const categories = await writeClient.fetch(`*[_type=="category"]{_id, title} | order(title asc)`);

        // ── 5. Prepare the draft response ──────────────────────────────────
        console.log("Returning draft for topic:", cleanTopic, "Authors found:", authors.length);
        return NextResponse.json({ 
            success: true, 
            draft: {
                title: aiContent.title,
                seoTitle: aiContent.seoTitle,
                seoDescription: aiContent.seoDescription,
                excerpt: aiContent.excerpt,
                readTime: aiContent.readTime,
                tags: aiContent.tags,
                body: finalBodyBlocks,
                mainImageAssetId: mainImageAsset?._id,
                mainImageUrl: mainImageAsset?.url,
            },
            authors,
            categories
        });

    } catch (error: unknown) {
        console.error('Agent API Error:', error);
        const msg = error instanceof Error ? error.message : 'Internal Server Error';
        return NextResponse.json({ error: msg }, { status: 500 });
    }
}
