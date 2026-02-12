import { NextResponse } from "next/server";
import { requireApiSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  let session: { userId: string; email: string; role: string };
  try {
    session = await requireApiSession();
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const user = await prisma.user.findUnique({
    where: { id: session.userId },
    include: {
      progress: true,
      attempts: { take: 5, orderBy: { createdAt: "desc" }, include: { exercise: true } },
      activities: { take: 5, orderBy: { createdAt: "desc" } },
      bookmarks: { take: 10, orderBy: { createdAt: "desc" } }
    }
  });

  if (!user) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(user);
}
