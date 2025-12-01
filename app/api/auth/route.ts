import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { password } = body;

        if (!password) {
            return NextResponse.json(
                { error: 'Password is required' },
                { status: 400 }
            );
        }

        const correctPassword = process.env.SITE_PASSWORD || 'admin';

        if (password === correctPassword) {
            // Set a cookie to indicate authentication
            const response = NextResponse.json({ success: true });
            response.cookies.set('authenticated', 'true', {
                httpOnly: true,
                secure: process.env.NODE_ENV === 'production',
                sameSite: 'lax',
                maxAge: 60 * 60 * 24 * 7, // 7 days
            });
            return response;
        } else {
            return NextResponse.json(
                { error: 'Incorrect password' },
                { status: 401 }
            );
        }
    } catch (error: any) {
        console.error('Error in POST /api/auth:', error);
        return NextResponse.json(
            { error: error.message || 'Authentication failed' },
            { status: 500 }
        );
    }
}

export async function GET(request: NextRequest) {
    try {
        const cookieStore = await cookies();
        const authenticated = cookieStore.get('authenticated')?.value === 'true';
        
        return NextResponse.json({ authenticated });
    } catch (error: any) {
        return NextResponse.json({ authenticated: false });
    }
}

export async function DELETE(request: NextRequest) {
    try {
        const response = NextResponse.json({ success: true });
        response.cookies.delete('authenticated');
        return response;
    } catch (error: any) {
        return NextResponse.json(
            { error: error.message || 'Logout failed' },
            { status: 500 }
        );
    }
}

