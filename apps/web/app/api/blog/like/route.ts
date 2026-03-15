import { NextResponse } from 'next/server';
import { writeClient } from '../../../../sanity/lib/client';

export async function POST(req: Request) {
    try {
        const { slug } = await req.json();
        if (!slug) {
            return NextResponse.json({ error: 'slug is required' }, { status: 400 });
        }

        // Find the post by slug
        const post = await writeClient.fetch<{ _id: string; likes: number } | null>(
            `*[_type == "post" && slug.current == $slug][0]{ _id, likes }`,
            { slug }
        );

        if (!post) {
            return NextResponse.json({ error: 'Post not found' }, { status: 404 });
        }

        const currentLikes = post.likes ?? 0;

        await writeClient
            .patch(post._id)
            .set({ likes: currentLikes + 1 })
            .commit();

        return NextResponse.json({ likes: currentLikes + 1 });
    } catch (error) {
        console.error('Like increment error:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
