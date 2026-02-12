import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import { exerciseSeed } from "../lib/content";

const prisma = new PrismaClient();

async function main() {
  const email = "demo@fluentforge.dev";
  const exists = await prisma.user.findUnique({ where: { email } });
  if (!exists) {
    await prisma.user.create({
      data: {
        email,
        password: await bcrypt.hash("password123", 12),
        role: "ADMIN",
        tier: "PRO"
      }
    });
  }

  for (const ex of exerciseSeed) {
    await prisma.exercise.upsert({
      where: { id: ex.id },
      create: {
        ...ex,
        options: ex.options ? JSON.stringify(ex.options) : null,
        sentenceParts: ex.sentenceParts ? JSON.stringify(ex.sentenceParts) : null,
        tags: JSON.stringify(ex.tags)
      },
      update: {
        ...ex,
        options: ex.options ? JSON.stringify(ex.options) : null,
        sentenceParts: ex.sentenceParts ? JSON.stringify(ex.sentenceParts) : null,
        tags: JSON.stringify(ex.tags)
      }
    });
  }
}

main().finally(() => prisma.$disconnect());
