import { NextResponse } from 'next/server';
import { writeClient } from '../../../sanity/lib/client';

export async function POST(req: Request) {
    try {
        const { email } = await req.json();

        if (!email || typeof email !== 'string') {
            return NextResponse.json({ error: 'A valid email is required.' }, { status: 400 });
        }

        const trimmedEmail = email.trim().toLowerCase();

        // Basic email format check
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(trimmedEmail)) {
            return NextResponse.json({ error: 'Invalid email format.' }, { status: 400 });
        }

        // Check for duplicates
        const existing = await writeClient.fetch(
            `*[_type == "subscriber" && email == $email][0]{ _id }`,
            { email: trimmedEmail }
        );

        if (existing) {
            return NextResponse.json({ error: 'This email is already subscribed.' }, { status: 409 });
        }

        // Create the subscriber document
        await writeClient.create({
            _type: 'subscriber',
            email: trimmedEmail,
            subscribedAt: new Date().toISOString(),
        });

        return NextResponse.json({ success: true });
    } catch (error) {
        console.error('Newsletter subscribe error:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
