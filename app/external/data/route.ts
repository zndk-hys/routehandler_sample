import { NextRequest, NextResponse } from "next/server";

const dataset = [
  "みずたまり",
  "こだち",
  "はれま",
  "ひだまり",
  "そよかぜ",
  "ゆうぐれ",
  "あさもや",
  "なぎさ",
  "こみち",
  "ほしぞら",
  "しずく",
  "よぞら",
  "こもれび",
  "なみおと",
  "あまつぶ",
  "ゆらぎ",
  "かぜおと",
  "たなびくくも",
  "ほのめ",
  "ゆきげしき",
]

/**
 * 外部APIをシミュレーション
 * qパラメータで検索文字列を受け付ける
 */
export function GET(request: NextRequest) {
  console.log('handle /external/data GET request');

  const q = request.nextUrl.searchParams.get('q') || '';

  const filtered = dataset.filter(word => {
    return q === '' || word.includes(q);
  });
  
  return NextResponse.json({
    matched: filtered,
  });
}