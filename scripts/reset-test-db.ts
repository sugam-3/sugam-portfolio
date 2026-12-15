import { execSync } from "node:child_process";
import { config } from "dotenv";
import { assertTestDatabase } from "../src/test/test-database";

// Empties the TEST database and rebuilds its tables. Used before every
// browser (E2E) test run, so each run starts from the same state.
//
// SAFETY: it refuses to run unless the database name ends with "_test".

config({ path: ".env.test", override: true });
assertTestDatabase(process.env.DATABASE_URL);

console.log("Resetting the TEST database (never your development database)...");
console.log("> npx prisma migrate reset --force");
// DATABASE_URL (the test database) is already set in this process, and the
// Prisma tool does not override variables that are already set.
execSync("npx prisma migrate reset --force", {
  stdio: "inherit",
  env: process.env,
});
console.log("The test database is ready.");