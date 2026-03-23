import { NextResponse } from 'next/server';

export async function GET() {
    // Return only non-sensitive config for debugging
    return NextResponse.json({
        BACKEND_URL: process.env.BACKEND_URL || 'NOT_SET',
        NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL || 'NOT_SET',
        NEXTAUTH_URL: process.env.NEXTAUTH_URL || 'NOT_SET',
        NODE_ENV: process.env.NODE_ENV,
        timestamp: new Date().toISOString()
    });
}
