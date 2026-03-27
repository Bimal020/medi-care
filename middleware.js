import { NextResponse } from 'next/server';
import { verifyJWT } from '@/lib/auth';

export async function middleware(request) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get('token')?.value;

  // 1. Dashboard Protection
  if (pathname.startsWith('/dashboard')) {
    if (!token) return NextResponse.redirect(new URL('/login', request.url));
    
    const payload = await verifyJWT(token);
    if (!payload) return NextResponse.redirect(new URL('/login', request.url));

    // Role-based redirection for the base /dashboard path
    if (pathname === '/dashboard') {
      const target = payload.role === 'DOCTOR' ? '/dashboard/doctor' : '/dashboard/patient';
      return NextResponse.redirect(new URL(target, request.url));
    }

    // RBAC: Prevent patients from accessing doctor dashboard
    if (pathname.startsWith('/dashboard/doctor') && payload.role !== 'DOCTOR') {
      return NextResponse.redirect(new URL('/dashboard/patient', request.url));
    }

    // RBAC: Prevent doctors from accessing patient dashboard
    if (pathname.startsWith('/dashboard/patient') && payload.role !== 'PATIENT') {
      return NextResponse.redirect(new URL('/dashboard/doctor', request.url));
    }
  }

  // 2. Booking Protection
  if (pathname.startsWith('/appointments/book')) {
    if (!token) return NextResponse.redirect(new URL('/login', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/dashboard/:path*', '/appointments/:path*'],
};
