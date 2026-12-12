// SAFETY GUARD. Tests create and delete data, so they must never run against
// your development database. A test database's name must end with "_test".
export function assertTestDatabase(
  url: string | undefined,
): asserts url is string {
  if (!url) {
    throw new Error(
      "DATABASE_URL is not set for the tests. Create the file .env.test (see the Phase 12 instructions).",
    );
  }

  let databaseName: string;
  try {
    databaseName = new URL(url).pathname.replace(/^\//, "");
  } catch {
    throw new Error("DATABASE_URL in .env.test is not a valid connection string.");
  }

  if (!databaseName.endsWith("_test")) {
    throw new Error(
      `Refusing to run the tests: the database "${databaseName}" is not a test database. Its name must end with _test.`,
    );
  }
}