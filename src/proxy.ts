import { NextResponse } from 'next/server';

export function proxy() {
  console.log('middleware is deprecated');
  return NextResponse.next();
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico).*)',
  ],
};
