import { NextResponse } from 'next/server';

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { name, email, phone, password } = body;

        if (!name || !email || !phone || !password) {
            return NextResponse.json(
                { error: 'All fields are required' },
                { status: 400 }
            );
        }

        if (password.length < 6) {
            return NextResponse.json(
                { error: 'Password must be at least 6 characters' },
                { status: 400 }
            );
        }

        // Forward to the Node.js backend
        const backendUrl = process.env.NEXT_PUBLIC_API_URL || process.env.BACKEND_URL || 'http://localhost:5000';
        const backendRes = await fetch(`${backendUrl}/api/auth/signup`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, email, phone, password }),
        });

        const data = await backendRes.json();

        if (!backendRes.ok) {
            return NextResponse.json(
                { error: data.message || 'Sign up failed' },
                { status: backendRes.status }
            );
        }

        return NextResponse.json(data, { status: 201 });

    } catch (err) {
        console.error('Sign up proxy error:', err);
        return NextResponse.json(
            { error: 'Unable to connect to the server. Please make sure the backend is running.' },
            { status: 503 }
        );
    }
}
