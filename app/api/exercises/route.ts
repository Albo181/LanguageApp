import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireApiSession } from "@/lib/auth";

export async function GET(req: NextRequest) {
  try {
    await requireApiSession();
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const level = req.nextUrl.searchParams.get("level");
  const business = req.nextUrl.searchParams.get("business");

  const rows = await prisma.exercise.findMany({
    where: {
      ...(level ? { cefr: level } : {}),
      ...(business === "1" ? { isBusiness: true } : {})
    },
    take: 120
  });

  const exercises = rows.map((r) => ({
    ...r,
    options: r.options ? JSON.parse(r.options) : null,
    sentenceParts: r.sentenceParts ? JSON.parse(r.sentenceParts) : null,
    tags: JSON.parse(r.tags)
  }));

  return NextResponse.json({ exercises });
}
