import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { getToken } from 'next-auth/jwt';

export async function middleware(req: NextRequest) {
    const enableAuth = process.env.ENABLE_M365_AUTH === 'true';

    if (!enableAuth) {
        return NextResponse.next();
    }

    const token = await getToken({ req, secret: process.env.NEXTAUTH_SECRET });
    const { pathname } = req.nextUrl;

    // Allow auth-related paths and public assets
    if (
        pathname.startsWith('/api/auth') ||
        pathname.includes('/_next') ||
        pathname === '/auth/signin'
    ) {
        return NextResponse.next();
    }

    if (!token) {
        const url = new URL('/api/auth/signin', req.url);
        return NextResponse.redirect(url);
    }

    return NextResponse.next();
}

export const config = {
    matcher: [
        /*
         * Match all request paths except for the ones starting with:
         * - api (API routes)
         * - _next/static (static files)
         * - _next/image (image optimization files)
         * - favicon.ico (favicon file)
         */
        '/((?!api|_next/static|_next/image|favicon.ico).*)',
    ],
};
