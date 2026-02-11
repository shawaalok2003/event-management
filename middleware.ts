import { NextRequest, NextResponse } from 'next/server';
import { jwtVerify } from 'jose';

const SECRET_KEY = new TextEncoder().encode(
    process.env.JWT_SECRET || 'your-secret-key-make-it-long-and-secure'
);

export async function middleware(request: NextRequest) {
    const { pathname } = request.nextUrl;
    const token = request.cookies.get('auth_token')?.value;

    // Paths that are always public
    if (
        pathname.startsWith('/_next') ||
        pathname.startsWith('/api/auth') ||
        pathname === '/favicon.ico'
    ) {
        return NextResponse.next();
    }

    // Auth pages (login/signup/admin-signup)
    const isAuthPage = pathname === '/login' || pathname === '/signup' || pathname === '/admin-signup';

    if (!token) {
        // If no token and trying to access protected route, redirect to login
        if (!isAuthPage) {
            return NextResponse.redirect(new URL('/login', request.url));
        }
        return NextResponse.next();
    }

    try {
        const { payload } = await jwtVerify(token, SECRET_KEY);
        const userRole = (payload as any).role;

        // If already logged in and trying to access auth pages, redirect to dashboard
        if (isAuthPage) {
            return NextResponse.redirect(new URL(`/${userRole}/dashboard`, request.url));
        }

        // Role-based access control
        if (pathname.startsWith('/admin') && userRole !== 'admin') {
            return NextResponse.redirect(new URL('/login', request.url));
        }
        if (pathname.startsWith('/vendor') && userRole !== 'vendor') {
            return NextResponse.redirect(new URL('/login', request.url));
        }
        if (pathname.startsWith('/user') && userRole !== 'user') {
            return NextResponse.redirect(new URL('/login', request.url));
        }

        return NextResponse.next();
    } catch (error) {
        // Token invalid or expired
        const response = NextResponse.redirect(new URL('/login', request.url));
        response.cookies.delete('auth_token');
        return response;
    }
}

export const config = {
    matcher: ['/((?!api/auth|_next/static|_next/image|favicon.ico).*)'],
};
