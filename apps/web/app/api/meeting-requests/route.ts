import { NextResponse } from 'next/server';

export async function POST(request: Request) {
    try {
        const body = await request.json();
        
        const backendUrl = process.env.NEXT_PUBLIC_API_URL || process.env.BACKEND_URL || 'http://localhost:5000';
        const res = await fetch(`${backendUrl}/api/meeting-requests`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(body)
        });

        const data = await res.json();
        
        if (!res.ok) {
            return NextResponse.json({ error: data.message || 'Failed to submit meeting request' }, { status: res.status });
        }

        return NextResponse.json(data);
    } catch (err) {
        console.error('Error proxying meeting request:', err);
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}