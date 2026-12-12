import { execSync } from "node:child_process";
import { assertTestDatabase } from "./test-database";

// Runs ONCE before all tests: makes sure the test database exists in the
// right shape. "migrate deploy" applies any migrations that are missing and
// does nothing if the database is already up to date.
//
// DATABASE_URL (from .env.test) is already set in this process, and the
// Prisma tool does not override variables that are already set, so it uses
// the test database even though your normal .env file also exists.
export default function setup() {
  assertTestDatabase(process.env.DATABASE_URL);

  console.log("Applying migrations to the test database...");
  execSync("npx prisma migrate deploy", { stdio: "inherit", env: process.env });
}