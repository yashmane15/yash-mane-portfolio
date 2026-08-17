import { PrismaClient } from '@prisma/client';

const globalStore = globalThis;
export const prisma = globalStore.__portfolioPrisma || new PrismaClient();
if (process.env.NODE_ENV !== 'production') globalStore.__portfolioPrisma = prisma;
