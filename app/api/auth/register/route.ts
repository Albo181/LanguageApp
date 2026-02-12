import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { createSessionCookie, hashPassword, signSession } from "@/lib/auth";
import { isRateLimited } from "@/lib/rate-limit";

const schema = z.object({
  email: z.string().email(),
  password: z.string().min(8)
});

export async function POST(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for") || "register";
  if (isRateLimited(`register:${ip}`, 8, 60000)) {
    return NextResponse.json({ error: "Too many attempts. Try again soon." }, { status: 429 });
  }

  const parsed = schema.safeParse(await req.json());
  if (!parsed.success) return NextResponse.json({ error: "Invalid input" }, { status: 400 });

  const existing = await prisma.user.findUnique({ where: { email: parsed.data.email.toLowerCase() } });
  if (existing) return NextResponse.json({ error: "Email already in use" }, { status: 409 });

  const user = await prisma.user.create({
    data: {
      email: parsed.data.email.toLowerCase(),
      password: await hashPassword(parsed.data.password)
    }
  });

  const token = await signSession({ userId: user.id, email: user.email, role: user.role });
  await createSessionCookie(token);

  return NextResponse.json({ ok: true });
}
