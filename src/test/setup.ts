import { assertTestDatabase } from "./test-database";

// Runs before EVERY test file: a second safety check, so no test file can
// ever touch anything but the test database.
assertTestDatabase(process.env.DATABASE_URL);