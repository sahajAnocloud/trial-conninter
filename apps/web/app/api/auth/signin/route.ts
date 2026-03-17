import { NextResponse } from 'next/server';

interface SignInRequest {
    identifier: string;
    password: string;
}

export async function POST(request: Request) {
    try {
        const body: SignInRequest = await request.json();
        const { identifier, password } = body;

        if (!identifier || !password) {
            return NextResponse.json(
                { error: 'Email/phone and password are required' },
                { status: 400 }
            );
        }

        // TODO: Implement actual authentication with database
        // For now, mock authentication
        console.log('Sign in attempt:', { identifier });

        // Mock successful sign in
        const token = 'mock-token-' + Date.now();

        return NextResponse.json({
            success: true,
            token,
            user: {
                id: 'user-' + Date.now(),
                identifier,
                displayName: 'User Name',
            },
        });
    } catch (err) {
        console.error('Sign in error:', err);
        return NextResponse.json(
            { error: 'Internal server error' },
            { status: 500 }
        );
    }
}
