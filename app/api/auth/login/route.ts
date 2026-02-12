import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { comparePassword, createSessionCookie, signSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { isRateLimited } from "@/lib/rate-limit";

const schema = z.object({
  email: z.string().email(),
  password: z.string().min(8)
});

export async function POST(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for") || "login";
  if (isRateLimited(`login:${ip}`, 12, 60000)) {
    return NextResponse.json({ error: "Too many login attempts." }, { status: 429 });
  }

  const parsed = schema.safeParse(await req.json());
  if (!parsed.success) return NextResponse.json({ error: "Invalid credentials" }, { status: 400 });

  const user = await prisma.user.findUnique({ where: { email: parsed.data.email.toLowerCase() } });
  if (!user) return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });

  const valid = await comparePassword(parsed.data.password, user.password);
  if (!valid) return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });

  const token = await signSession({ userId: user.id, email: user.email, role: user.role });
  await createSessionCookie(token);
  return NextResponse.json({ ok: true });
}
