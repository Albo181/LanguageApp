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

  const user = await prisma.user.findUnique({ where: { id: session.userId } });
  if (!user || user.role !== "ADMIN") return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  const payload = await req.json();
  if (!payload.id || !payload.type || !payload.prompt || !payload.answer || !payload.explanation) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  await prisma.exercise.upsert({
    where: { id: payload.id },
    create: {
      ...payload,
      options: payload.options ? JSON.stringify(payload.options) : null,
      sentenceParts: payload.sentenceParts ? JSON.stringify(payload.sentenceParts) : null,
      tags: JSON.stringify(payload.tags || [])
    },
    update: {
      ...payload,
      options: payload.options ? JSON.stringify(payload.options) : null,
      sentenceParts: payload.sentenceParts ? JSON.stringify(payload.sentenceParts) : null,
      tags: JSON.stringify(payload.tags || [])
    }
  });

  return NextResponse.json({ message: "Exercise saved" });
}
