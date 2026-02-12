import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireApiSession } from "@/lib/auth";

export async function POST(req: NextRequest) {
  let session: { userId: string; email: string; role: string };
  try {
    session = await requireApiSession();
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { exerciseId, reason } = await req.json();
  if (!exerciseId) return NextResponse.json({ error: "exerciseId required" }, { status: 400 });

  await prisma.reportedItem.create({
    data: { userId: session.userId, exerciseId, reason: reason || "Needs review" }
  });

  return NextResponse.json({ ok: true });
}
