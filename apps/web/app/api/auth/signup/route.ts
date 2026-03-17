import { NextResponse } from 'next/server';

interface SignUpRequest {
    name: string;
    email: string;
    phone: string;
    password: string;
}

export async function POST(request: Request) {
    try {
        const body: SignUpRequest = await request.json();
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

        // TODO: Implement actual user creation with database
        // TODO: Check for duplicate email/phone
        // For now, mock user creation
        console.log('Sign up attempt:', { name, email, phone });

        // Mock successful sign up
        const token = 'mock-token-' + Date.now();

        return NextResponse.json({
            success: true,
            token,
            user: {
                id: 'user-' + Date.now(),
                name,
                email,
                phone,
            },
        });
    } catch (err) {
        console.error('Sign up error:', err);
        return NextResponse.json(
            { error: 'Internal server error' },
            { status: 500 }
        );
    }
}
