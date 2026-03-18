import { createClient } from '@sanity/client';
import fs from 'fs';
import path from 'path';

// Extract Sanity credentials from .env.local
function findEnv() {
    let curr = process.cwd();
    while (curr !== path.parse(curr).root) {
        const p = path.join(curr, '.env.local');
        if (fs.existsSync(p)) return p;
        const pWeb = path.join(curr, 'apps/web/.env.local');
        if (fs.existsSync(pWeb)) return pWeb;
        curr = path.dirname(curr);
    }
    return null;
}

const envPath = findEnv();
if (!envPath) {
    console.error('Could not find .env.local');
    process.exit(1);
}

const envContent = fs.readFileSync(envPath, 'utf8');
const getEnv = (key) => {
    const match = envContent.match(new RegExp(`${key}=["']?(.*?)["']?$` , 'm'));
    return match ? match[1] : null;
};

const projectId = getEnv('NEXT_PUBLIC_SANITY_PROJECT_ID');
const dataset = getEnv('NEXT_PUBLIC_SANITY_DATASET') || 'production';
const token = getEnv('SANITY_API_TOKEN');

const client = createClient({
    projectId,
    dataset,
    apiVersion: '2023-01-01',
    token,
    useCdn: false,
});

const imageModels = ['flux', 'turbo', 'sana'];
const fallbackImages = [
    "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=1200&h=675",
    "https://images.unsplash.com/photo-1504813184591-1875c45798a1?auto=format&fit=crop&q=80&w=1200&h=675",
    "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=1200&h=675",
    "https://images.unsplash.com/photo-1504439468489-c8920d796a29?auto=format&fit=crop&q=80&w=1200&h=675",
    "https://images.unsplash.com/photo-1581056771107-24ca5f0322c4?auto=format&fit=crop&q=80&w=1200&h=675",
    "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=1200&h=675",
    "https://images.unsplash.com/photo-1584036561566-baf8f5f1b144?auto=format&fit=crop&get=80&w=1200&h=675",
    "https://images.unsplash.com/photo-1586773860418-d3196695b16?auto=format&fit=crop&q=80&w=1200&h=675",
    "https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?auto=format&fit=crop&q=80&w=1200&h=675",
    "https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&q=80&w=1200&h=675"
];

async function backfill() {
    try {
        const posts = await client.fetch(`*[_type=="post" && !defined(mainImage)]{_id, title}`);
        console.log(`Found ${posts.length} posts missing images.`);

        for (const post of posts) {
            console.log(`\n--- Working on: ${post.title} (${post._id}) ---`);
            let mainImageAsset = null;

            for (const model of imageModels) {
                try {
                    const seed = Math.floor(Math.random() * 1000000);
                    const encodedPrompt = encodeURIComponent(`Professional high-tech healthcare technology, minimalist: ${post.title}`);
                    const imgUrl = `https://image.pollinations.ai/prompt/${encodedPrompt}?width=1202&height=676&nologo=true&seed=${seed}&model=${model}`;

                    console.log(`[${post.title}] Attempting ${model}...`);
                    const imgFetch = await fetch(imgUrl, { signal: AbortSignal.timeout(60000) });
                    if (imgFetch.ok) {
                        const buffer = await imgFetch.arrayBuffer();
                        mainImageAsset = await client.assets.upload('image', Buffer.from(buffer), {
                            filename: `${post._id}_cover.jpg`,
                        });
                        console.log(`Successfully generated and uploaded image with ${model}`);
                        break;
                    } else {
                        console.log(`${model} failed with status: ${imgFetch.status}`);
                    }
                } catch (err) {
                    console.error(`Error with ${model}: ${err.message}`);
                }
                await new Promise(r => setTimeout(r, 4000)); // Increased delay to 4s
            }

            if (!mainImageAsset) {
                try {
                    console.log(`All AI models failed for "${post.title}". Using stable pool fallback...`);
                    const imageIndex = Math.abs(post.title.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0)) % fallbackImages.length;
                    const fallbackImageUrl = fallbackImages[imageIndex];
                    
                    const res = await fetch(fallbackImageUrl);
                    if (res.ok) {
                        const buffer = await res.arrayBuffer();
                        mainImageAsset = await client.assets.upload('image', Buffer.from(buffer), {
                            filename: `${post._id}_fallback.jpg`,
                        });
                    }
                } catch (fallbackErr) {
                    console.error(`Static fallback failed: ${fallbackErr.message}`);
                }
            }

            if (mainImageAsset) {
                await client.patch(post._id).set({
                    mainImage: {
                        _type: 'image',
                        asset: { _type: 'reference', _ref: mainImageAsset._id },
                        alt: post.title,
                    }
                }).commit();
                console.log(`✅ Successfully updated "${post.title}" with new image.`);
            } else {
                console.error(`❌ Could not provide an image for "${post.title}"`);
            }
            
            // Extra delay between posts
            await new Promise(r => setTimeout(r, 2000));
        }
        console.log('\nBackfill completed.');
    } catch (err) {
        console.error('Fatal execution error:', err.message);
    }
}

backfill();
