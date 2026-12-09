import "dotenv/config"; // loads variables from .env
import { defineConfig, env } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
  },
  datasource: {
    // env() reads DATABASE_URL and fails with a clear message if missing
    url: env("DATABASE_URL"),
  },
});