import { fileURLToPath } from "node:url";
import { config } from "dotenv";
import { defineConfig } from "vitest/config";

// Load the TEST database settings from .env.test. "override: true" makes them
// win over anything else. Note that the normal .env file is NOT loaded here,
// so tests never see your real database or email password.
config({ path: ".env.test", override: true });

export default defineConfig({
  resolve: {
    // Lets tests use the same "@/..." imports as the rest of the project.
    alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) },
  },
  test: {
    environment: "node",
    include: ["src/**/*.test.ts"],
    globalSetup: ["./src/test/global-setup.ts"],
    setupFiles: ["./src/test/setup.ts"],

    // Test files that share ONE database must not run at the same time.
    fileParallelism: false,

    coverage: {
      provider: "v8",
      include: ["src/lib/**", "src/validation/**", "src/server/**"],
      exclude: [
        "src/**/*.test.ts",
        "src/test/**",
        "src/generated/**",
        "src/server/actions/**",
      ],
      reporter: ["text", "html"],
    },
  },
});