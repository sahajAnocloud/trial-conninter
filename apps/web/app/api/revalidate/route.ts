import { revalidatePath } from 'next/cache';
import { NextResponse } from 'next/server';

export async function POST(req: Request) {
    try {
        const { searchParams } = new URL(req.url);
        const secret = searchParams.get('secret');

        const expectedSecret = process.env.SANITY_REVALIDATE_SECRET;
        if (!expectedSecret) {
            return NextResponse.json({ error: 'SANITY_REVALIDATE_SECRET is not set in .env.local' }, { status: 500 });
        }

        if (secret !== expectedSecret) {
            return NextResponse.json({ error: 'Invalid secret token' }, { status: 401 });
        }

        // Revalidate all blog-related pages
        revalidatePath('/blog');
        revalidatePath('/blog/[slug]', 'page');
        revalidatePath('/');

        return NextResponse.json({ revalidated: true, timestamp: new Date().toISOString() });
    } catch (error) {
        console.error('Revalidate error:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
