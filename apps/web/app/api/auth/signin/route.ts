import { NextResponse } from 'next/server';

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { identifier, password } = body;

        if (!identifier || !password) {
            return NextResponse.json(
                { error: 'Email/phone and password are required' },
                { status: 400 }
            );
        }

        // Forward to the Node.js backend
        // The backend uses "email" field for login
        const backendRes = await fetch('http://localhost:5000/api/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email: identifier, password }),
        });

        const data = await backendRes.json();

        if (!backendRes.ok) {
            return NextResponse.json(
                { error: data.message || 'Invalid email or password' },
                { status: backendRes.status }
            );
        }

        return NextResponse.json(data, { status: 200 });

    } catch (err) {
        console.error('Sign in proxy error:', err);
        return NextResponse.json(
            { error: 'Unable to connect to the server. Please make sure the backend is running.' },
            { status: 503 }
        );
    }
}
