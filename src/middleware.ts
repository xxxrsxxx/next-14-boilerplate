import { DeviceType } from '@/constants';

import { NextRequest, NextResponse, userAgent } from 'next/server';

export function middleware(request: NextRequest) {
  const device = getDeviceType(request);
  const url = request.nextUrl.clone();

  if (device === DeviceType.MOBILE) {
    request.nextUrl.pathname = `/ko/mobile${url.pathname}`;
  } else {
    request.nextUrl.pathname = `/ko/pc${url.pathname}`;
  }

  return NextResponse.rewrite(request.nextUrl);
}

export const config = {
  matcher: [
    // This entry handles the root of the base path and should always be included
    '/',
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - img (public/img files)
     * - favicon.ico, sitemap.xml, robots.txt (metadata files)
     * - wc, shared-ui (web components)
     */
    '/((?!_next/static|_next/image|img/|favicon.ico|sitemap.xml|robots.txt|mockServiceWorker.js|wc|shared-ui).*)',
  ],
};

function getDeviceType(request: NextRequest): DeviceType {
  const { device } = userAgent({ headers: request.headers });
  const isMobile = device.type === 'mobile';

  return isMobile ? DeviceType.MOBILE : DeviceType.PC;
}
