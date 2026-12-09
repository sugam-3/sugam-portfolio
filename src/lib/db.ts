import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../generated/prisma/client";

// The shared database client for the whole app.
// Other files do:  import { prisma } from "@/lib/db";

const connectionString = process.env.DATABASE_URL;

// Fail early with a clear message instead of a confusing error later.
if (!connectionString) {
  throw new Error("DATABASE_URL is not set. Add it to your .env file.");
}

function createPrismaClient() {
  // The adapter opens and manages connections to PostgreSQL.
  const adapter = new PrismaPg({ connectionString });
  return new PrismaClient({ adapter });
}

// WHY a "singleton":
// In development, Next.js reloads your code every time you save a file.
// Without this trick, each reload would create a NEW database client with
// its own connections, and PostgreSQL would soon run out of connections.
// We store one client on "globalThis", which survives reloads, and reuse it.
const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

export const prisma = globalForPrisma.prisma ?? createPrismaClient();

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}