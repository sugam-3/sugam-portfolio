import "dotenv/config"; // scripts do not get Next.js's automatic .env loading
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../src/generated/prisma/client";

// A one-off script: connect, run a simple query, report, disconnect.
async function main() {
  const connectionString = process.env.DATABASE_URL;

  if (!connectionString) {
    console.error("DATABASE_URL is not set. Check your .env file.");
    process.exit(1);
  }

  const prisma = new PrismaClient({
    adapter: new PrismaPg({ connectionString }),
  });

  try {
    // $queryRaw runs raw SQL. This one asks PostgreSQL for its version.
    const result = await prisma.$queryRaw<
      { version: string }[]
    >`SELECT version() AS version`;

    console.log("Connected to PostgreSQL.");
    console.log("Version:", result[0]?.version);
  } catch (error) {
    console.error("Connection failed:", error);
    process.exitCode = 1;
  } finally {
    // Always close the connection, or this script would never exit.
    await prisma.$disconnect();
  }
}

main();