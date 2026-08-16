import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as typeof globalThis & {
  estateCrmPrisma?: PrismaClient;
};

export const prisma = globalForPrisma.estateCrmPrisma ?? new PrismaClient();

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.estateCrmPrisma = prisma;
}

export type { PrismaClient };
