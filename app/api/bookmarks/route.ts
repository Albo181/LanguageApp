import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireApiSession } from "@/lib/auth";

export async function GET() {
  let session: { userId: string; email: string; role: string };
  try {
    session = await requireApiSession();
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const items = await prisma.phraseBookmark.findMany({ where: { userId: session.userId }, orderBy: { createdAt: "desc" } });
  return NextResponse.json({ items });
}

export async function POST(req: NextRequest) {
  let session: { userId: string; email: string; role: string };
  try {
    session = await requireApiSession();
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { phrase, category } = await req.json();
  if (!phrase) return NextResponse.json({ error: "phrase required" }, { status: 400 });

  await prisma.phraseBookmark.upsert({
    where: { userId_phrase: { userId: session.userId, phrase } },
    create: { userId: session.userId, phrase, category: category || "General" },
    update: { category: category || "General" }
  });

  return NextResponse.json({ ok: true });
}
