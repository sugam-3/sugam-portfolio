import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

export default defineConfig({
  resolve: {
    // Lets tests use the same "@/..." imports as the rest of the project.
    alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) },
  },
  test: {
    environment: "node",
    include: ["src/**/*.test.ts"],

    coverage: {
      provider: "v8",
      include: ["src/lib/**", "src/validation/**", "src/server/**", "src/data/**"],
      exclude: ["src/**/*.test.ts", "src/server/actions/**"],
      reporter: ["text", "html"],
    },
  },
});