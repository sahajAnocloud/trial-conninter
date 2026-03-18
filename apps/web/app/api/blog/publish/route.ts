import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { writeClient } from '../../../../sanity/lib/client';

export async function POST(req: Request) {
    try {
        const { 
            title, 
            seoTitle, 
            seoDescription, 
            excerpt, 
            readTime, 
            tags, 
            body, 
            mainImageAssetId,
            authorId,
            categoryId
        } = await req.json();

        if (!title || !body) {
            return NextResponse.json({ error: 'Title and content are required.' }, { status: 400 });
        }

        console.log("Publishing post with title:", title, "Author:", authorId, "Category:", categoryId);

        const slugString = title
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/(^-|-$)+/g, '');

        const doc = {
            _type: 'post',
            title,
            seoTitle,
            seoDescription,
            slug: { _type: 'slug', current: slugString },
            publishedAt: new Date().toISOString(),
            excerpt,
            readTime,
            tags,
            body,
            ...(mainImageAssetId && {
                mainImage: {
                    _type: 'image',
                    asset: { _type: 'reference', _ref: mainImageAssetId },
                    alt: title,
                },
            }),
            ...(authorId && { author: { _type: 'reference', _ref: authorId } }),
            ...(categoryId && { categories: [{ _key: crypto.randomUUID(), _type: 'reference', _ref: categoryId }] }),
        };

        const created = await writeClient.create(doc);

        // Clear cache
        revalidatePath('/blog');
        revalidatePath('/');

        return NextResponse.json({ success: true, post: created });

    } catch (error: unknown) {
        console.error('Publish API Error:', error);
        const msg = error instanceof Error ? error.message : 'Internal Server Error';
        return NextResponse.json({ error: msg }, { status: 500 });
    }
}
