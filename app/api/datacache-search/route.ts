import { NextRequest } from "next/server";

/**
 * データキャッシュ使用
 * パラメータ毎に/external/dataへのリクエストがキャッシュされる
 */
export async function GET(request: NextRequest) {
  console.log('handle /api/datacache-search GET request');

  const q = request.nextUrl.searchParams.get('q') || '';

  const url = new URL(request.url);
  url.pathname = '/external/data';
  url.searchParams.set('q', q);

  return await fetch(url.toString(), {
    next: {
      revalidate: 3600,
    }
  });
}