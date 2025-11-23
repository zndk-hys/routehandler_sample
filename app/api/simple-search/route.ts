import { NextRequest } from "next/server";

/**
 * キャッシュ指定なし
 */
export async function GET(request: NextRequest) {
  console.log('handle /api/simple-search GET request');

  const q = request.nextUrl.searchParams.get('q') || '';

  const url = new URL(request.url);
  url.pathname = '/external/data';
  url.searchParams.set('q', q);

  return await fetch(url.toString());
}