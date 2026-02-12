import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { createSessionCookie, signSession } from "@/lib/auth";

export async function POST() {
  if (process.env.NODE_ENV === "production") {
    return NextResponse.json({ error: "Demo login disabled in production" }, { status: 403 });
  }

  const email = "demo@fluentforge.dev";
  let user = await prisma.user.findUnique({ where: { email } });

  if (!user) {
    user = await prisma.user.create({
      data: {
        email,
        password: await bcrypt.hash("password123", 12),
        role: "ADMIN",
        tier: "PRO"
      }
    });
  }

  const token = await signSession({ userId: user.id, email: user.email, role: user.role });
  await createSessionCookie(token);

  return NextResponse.json({ ok: true });
}
