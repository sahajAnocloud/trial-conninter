import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
    const { pathname } = request.nextUrl;

    // Check for NextAuth session cookies
    const isAuth =
        request.cookies.has('next-auth.session-token') ||
        request.cookies.has('__Secure-next-auth.session-token');

    const isLoginPage = pathname === '/admin/login';

    // Debugging (Remove in production)
    console.log(`Middleware: ${pathname}, isAuth: ${isAuth}`);

    // If not authenticated and trying to access any /admin page (except login), redirect to /admin/login
    if (!isAuth && !isLoginPage && pathname.startsWith('/admin')) {
        return NextResponse.redirect(new URL('/admin/login', request.url));
    }

    // If authenticated and trying to access the login page, redirect to the admin dashboard
    if (isAuth && isLoginPage) {
        return NextResponse.redirect(new URL('/admin', request.url));
    }

    return NextResponse.next();
}

export const config = {
    matcher: ['/admin', '/admin/:path*'],
};