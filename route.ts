// =============================================
// 📤 POST /api/share — AI Format Share Message
// =============================================

import { NextRequest, NextResponse } from "next/server";
import { formatAllPlatforms } from "@/lib/utils/shareFormatter";
import { Article } from "@/types";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const article: Article = body.article;

    if (!article) {
      return NextResponse.json({ error: "Article required" }, { status: 400 });
    }

    const shareMessage = await formatAllPlatforms(article);

    return NextResponse.json({ shareMessage });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
