import { NextResponse } from 'next/server';
import { writeClient } from '../../../../sanity/lib/client';

export async function POST(req: Request) {
    try {
        const { slug } = await req.json();
        if (!slug) {
            return NextResponse.json({ error: 'slug is required' }, { status: 400 });
        }

        // Find the post by slug
        const post = await writeClient.fetch<{ _id: string; views: number } | null>(
            `*[_type == "post" && slug.current == $slug][0]{ _id, views }`,
            { slug }
        );

        if (!post) {
            return NextResponse.json({ error: 'Post not found' }, { status: 404 });
        }

        const currentViews = post.views ?? 0;

        await writeClient
            .patch(post._id)
            .set({ views: currentViews + 1 })
            .commit();

        return NextResponse.json({ views: currentViews + 1 });
    } catch (error) {
        console.error('View increment error:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
