import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

declare global {
  // eslint-disable-next-line no-var
  var _prisma: PrismaClient | undefined;
}

function createClient() {
  // Vercel injects POSTGRES_URL; local dev uses DATABASE_URL
  const url = process.env.POSTGRES_URL ?? process.env.DATABASE_URL;
  if (!url) throw new Error("No database URL found (POSTGRES_URL or DATABASE_URL)");
  const adapter = new PrismaPg(url);
  return new PrismaClient({ adapter } as ConstructorParameters<typeof PrismaClient>[0]);
}

export const prisma = global._prisma ?? createClient();

if (process.env.NODE_ENV !== "production") global._prisma = prisma;
