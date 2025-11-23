import { NextRequest } from "next/server";

export const dynamic = 'force-static';

/**
 * force-static使用
 * 静的ビルド時にURLを解決できないためビルドに失敗する
 */
export async function GET(request: NextRequest) {
  console.log('handle /api/forcecache-search GET request');

  const q = request.nextUrl.searchParams.get('q') || '';

  const url = new URL(request.url);
  url.pathname = '/external/data';
  url.searchParams.set('q', q);

  return await fetch(url.toString());
}