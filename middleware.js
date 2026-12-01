import { NextResponse } from 'next/server';
import { verifyToken } from './lib/auth';

export async function middleware(req) {
  const { pathname } = req.nextUrl;
  const token = req.cookies.get('token')?.value;

  const isAuthPage = pathname === '/login' || pathname === '/register';
  const isAdminRoute = pathname.startsWith('/admin');
  const isUserRoute = pathname.startsWith('/user');

  // If not logged in and trying to access protected routes
  if ((isAdminRoute || isUserRoute) && !token) {
    return NextResponse.redirect(new URL('/login', req.url));
  }

  if (token) {
    const payload = await verifyToken(token);

    if (!payload) {
      // Invalid/expired token
      const res = NextResponse.redirect(new URL('/login', req.url));
      res.cookies.delete('token');
      return res;
    }

    // Admin-only routes
    if (isAdminRoute && payload.role !== 'admin') {
      return NextResponse.redirect(new URL('/user/dashboard', req.url));
    }

    // Already logged in, redirect away from auth pages
    if (isAuthPage) {
      return NextResponse.redirect(
        new URL(payload.role === 'admin' ? '/admin/dashboard' : '/user/dashboard', req.url)
      );
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/admin/:path*', '/user/:path*', '/login', '/register'],
};