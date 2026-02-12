import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { requireApiSession } from "@/lib/auth";

const schema = z.object({
  exerciseId: z.string(),
  response: z.string(),
  correct: z.boolean(),
  timeSpentSec: z.number().int().min(0)
});

export async function POST(req: NextRequest) {
  let session: { userId: string; email: string; role: string };
  try {
    session = await requireApiSession();
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const parsed = schema.safeParse(await req.json());
  if (!parsed.success) return NextResponse.json({ error: "Invalid payload" }, { status: 400 });

  const [user, exercise] = await Promise.all([
    prisma.user.findUnique({ where: { id: session.userId } }),
    prisma.exercise.findUnique({ where: { id: parsed.data.exerciseId } })
  ]);

  if (!user || !exercise) return NextResponse.json({ error: "Not found" }, { status: 404 });

  const baseXp = parsed.data.correct ? exercise.xp : Math.ceil(exercise.xp / 3);
  const freeCap = 120;
  const remainingToday = Math.max(0, freeCap - user.dailyXp);
  const xpAwarded = user.tier === "PRO" ? baseXp : Math.min(baseXp, remainingToday);

  const today = new Date();
  const newDay = !user.lastStudyAt || user.lastStudyAt.toDateString() !== today.toDateString();
  const nextDailyXp = newDay ? xpAwarded : user.dailyXp + xpAwarded;
  const totalXp = user.xp + xpAwarded;
  const level = Math.floor(totalXp / 120) + 1;

  await prisma.$transaction(async (tx) => {
    await tx.attempt.create({ data: { ...parsed.data, userId: session.userId, xpAwarded } });

    const existing = await tx.skillStats.findUnique({ where: { userId_skill: { userId: session.userId, skill: exercise.skill } } });
    const attempts = (existing?.attempts || 0) + 1;
    const correct = (existing?.correct || 0) + (parsed.data.correct ? 1 : 0);

    await tx.skillStats.upsert({
      where: { userId_skill: { userId: session.userId, skill: exercise.skill } },
      create: { userId: session.userId, skill: exercise.skill, attempts, correct, accuracy: correct / attempts },
      update: { attempts, correct, accuracy: correct / attempts }
    });

    await tx.activity.create({
      data: {
        userId: session.userId,
        label: parsed.data.correct ? "Correct answer" : "Attempted exercise",
        metadata: `${exercise.topic} • ${exercise.cefr} • +${xpAwarded} XP`
      }
    });

    await tx.user.update({
      where: { id: session.userId },
      data: {
        xp: totalXp,
        level,
        dailyXp: nextDailyXp,
        streak: newDay ? user.streak + 1 : user.streak,
        lastStudyAt: today
      }
    });
  });

  return NextResponse.json({ ok: true, xpAwarded, freeCapReached: user.tier === "FREE" && user.dailyXp + xpAwarded >= freeCap });
}
