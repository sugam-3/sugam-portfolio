import { execSync } from "node:child_process";
import { config } from "dotenv";
import { assertTestDatabase } from "../src/test/test-database";

// Empties the TEST database, rebuilds its tables, and fills it with the
// placeholder content. Used before every E2E run, so each run starts from
// exactly the same state.
//
// SAFETY: it refuses to run unless the database name ends with "_test".

config({ path: ".env.test", override: true });
assertTestDatabase(process.env.DATABASE_URL);

function run(command: string) {
  console.log(`> ${command}`);
  // DATABASE_URL (the test database) is already set in this process, and the
  // Prisma tool does not override variables that are already set.
  execSync(command, { stdio: "inherit", env: process.env });
}

console.log("Resetting the TEST database (never your development database)...");
run("npx prisma migrate reset --force");
run("npx tsx prisma/seed.ts");
console.log("The test database is ready.");