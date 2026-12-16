import { afterEach, describe, expect, it, vi } from "vitest";

// env.ts checks the environment when it is first imported, so each test
// sets some variables, resets the module cache, and imports it again.
async function loadEnv(overrides: Record<string, string> = {}) {
  vi.resetModules();
  for (const [key, value] of Object.entries(overrides)) {
    vi.stubEnv(key, value);
  }
  const loaded = await import("./env");
  return loaded.env;
}

const completeEmailSettings = {
  SMTP_HOST: "smtp.example.com",
  SMTP_PORT: "465",
  SMTP_USER: "user",
  SMTP_PASSWORD: "secret",
  EMAIL_FROM: "Site <site@example.com>",
  CONTACT_NOTIFY_TO: "me@example.com",
};

afterEach(() => {
  vi.unstubAllEnvs();
  vi.resetModules();
});

describe("environment validation", () => {
  it("uses sensible defaults for optional settings", async () => {
    const env = await loadEnv({
      SITE_URL: "",
      CONTACT_RATE_LIMIT_MAX: "5",
      CONTACT_DELIVERY_MODE: "",
    });

    expect(env.SITE_URL).toBe("http://localhost:3000");
    expect(env.CONTACT_RATE_LIMIT_MAX).toBe(5);
    expect(env.CONTACT_DELIVERY_MODE).toBe("smtp");
    expect(env.SMTP_HOST).toBeUndefined();
  });

  it("removes trailing slashes from SITE_URL", async () => {
    const env = await loadEnv({ SITE_URL: "https://example.com///" });
    expect(env.SITE_URL).toBe("https://example.com");
  });

  it("rejects a SITE_URL that is not a web address", async () => {
    await expect(loadEnv({ SITE_URL: "ftp://example.com" })).rejects.toThrow(/SITE_URL/);
    await expect(loadEnv({ SITE_URL: "not a url" })).rejects.toThrow(/SITE_URL/);
  });

  it("accepts the two delivery modes and rejects anything else", async () => {
    expect((await loadEnv({ CONTACT_DELIVERY_MODE: "log" })).CONTACT_DELIVERY_MODE).toBe("log");
    expect((await loadEnv({ CONTACT_DELIVERY_MODE: "smtp" })).CONTACT_DELIVERY_MODE).toBe("smtp");
    await expect(loadEnv({ CONTACT_DELIVERY_MODE: "carrier-pigeon" })).rejects.toThrow(
      /CONTACT_DELIVERY_MODE/,
    );
  });

  it("turns text numbers into numbers", async () => {
    const env = await loadEnv({ CONTACT_RATE_LIMIT_MAX: "10" });
    expect(env.CONTACT_RATE_LIMIT_MAX).toBe(10);
  });

  it("rejects a rate limit below 1", async () => {
    await expect(loadEnv({ CONTACT_RATE_LIMIT_MAX: "0" })).rejects.toThrow();
  });

  it("accepts a complete set of email settings", async () => {
    const env = await loadEnv(completeEmailSettings);

    expect(env.SMTP_HOST).toBe("smtp.example.com");
    expect(env.SMTP_PORT).toBe(465);
    expect(env.CONTACT_NOTIFY_TO).toBe("me@example.com");
  });

  it("treats empty email settings as not set", async () => {
    const env = await loadEnv({
      SMTP_HOST: "",
      SMTP_PORT: "",
      SMTP_USER: "",
      SMTP_PASSWORD: "",
      EMAIL_FROM: "",
      CONTACT_NOTIFY_TO: "",
    });

    expect(env.SMTP_HOST).toBeUndefined();
    expect(env.SMTP_PORT).toBeUndefined();
  });

  it("rejects email settings that are only partly filled in", async () => {
    await expect(loadEnv({ SMTP_HOST: "smtp.example.com" })).rejects.toThrow(
      /Email settings are incomplete/,
    );
  });

  it("rejects a port that is not a number", async () => {
    await expect(
      loadEnv({ ...completeEmailSettings, SMTP_PORT: "abc" }),
    ).rejects.toThrow(/SMTP_PORT/);
  });

  it("rejects an invalid notification address", async () => {
    await expect(
      loadEnv({ ...completeEmailSettings, CONTACT_NOTIFY_TO: "not-an-email" }),
    ).rejects.toThrow(/CONTACT_NOTIFY_TO/);
  });
});