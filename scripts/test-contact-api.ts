import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../src/generated/prisma/client";

// An end-to-end test of POST /api/contact.
// The server must be running (npm run dev, or npm start).

const baseUrl = process.env.TEST_BASE_URL ?? "http://localhost:3000";
const endpoint = `${baseUrl}/api/contact`;
const rateLimitMax = Number(process.env.CONTACT_RATE_LIMIT_MAX ?? 5);

// Identifies this run. Every visitor label below contains it, so labels
// from different runs can never collide, even though the server remembers
// rate-limit counts for a whole hour.
const runId = Date.now();
let visitorCounter = 0;

// A fresh fake visitor for every call. The server only needs some text
// in the X-Forwarded-For header to tell visitors apart.
function newVisitor(label = "visitor"): string {
  visitorCounter += 1;
  return `test-${runId}-${visitorCounter}-${label}`;
}

let passed = 0;
let failed = 0;

function check(name: string, condition: boolean, detail = "") {
  if (condition) {
    passed += 1;
    console.log(`  PASS  ${name}`);
  } else {
    failed += 1;
    console.log(`  FAIL  ${name} ${detail}`);
  }
}

type PostOptions = {
  visitor?: string;
  contentType?: string;
  raw?: string;
};

async function post(payload: unknown, options: PostOptions = {}) {
  const response = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": options.contentType ?? "application/json",
      "X-Forwarded-For": options.visitor ?? newVisitor(),
    },
    body: options.raw ?? JSON.stringify(payload),
  });

  const text = await response.text();
  let json: Record<string, unknown> | undefined;
  try {
    json = JSON.parse(text) as Record<string, unknown>;
  } catch {
    json = undefined;
  }

  return { status: response.status, headers: response.headers, json };
}

async function main() {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    console.error("DATABASE_URL is not set. Check your .env file.");
    process.exit(1);
  }

  const prisma = new PrismaClient({
    adapter: new PrismaPg({ connectionString }),
  });

  const email = `api-test-${runId}@example.com`;
  const honeypotEmail = `api-test-honeypot-${runId}@example.com`;

  const validMessage = {
    name: "API Test",
    email,
    subject: "Test subject",
    message: "This is a test message from the API test script.",
    hpField: "",
  };

  console.log(`Contact API tests against ${endpoint}\n`);

  try {
    // 1. A valid message
    const first = await post(validMessage);
    check("valid message is accepted (201)", first.status === 201);
    check(
      "valid message was stored (1 row)",
      (await prisma.contactMessage.count({ where: { email } })) === 1,
    );

    // 2. The identical message again (as a different visitor)
    const second = await post(validMessage);
    check(
      "identical message is accepted but not stored twice",
      second.status === 201 &&
        (await prisma.contactMessage.count({ where: { email } })) === 1,
    );

    // 3. Honeypot filled in: looks like success, stores nothing
    const honeypot = await post({
      ...validMessage,
      email: honeypotEmail,
      hpField: "http://spam.example",
    });
    check("honeypot submission looks successful (201)", honeypot.status === 201);
    check(
      "honeypot submission was NOT stored",
      (await prisma.contactMessage.count({
        where: { email: honeypotEmail },
      })) === 0,
    );

    // 4. Invalid input
    const invalid = await post({
      name: "A",
      email: "not-an-email",
      subject: "Hi",
      message: "short",
    });
    check("invalid input is rejected (400)", invalid.status === 400);
    const fieldErrors = invalid.json?.fieldErrors as
      | Record<string, unknown>
      | undefined;
    check(
      "field errors are reported for email and message",
      Boolean(fieldErrors && "email" in fieldErrors && "message" in fieldErrors),
    );

    // 5. Wrong content type
    const wrongType = await post(null, {
      contentType: "text/plain",
      raw: "hello",
    });
    check("non-JSON content type is rejected (415)", wrongType.status === 415);

    // 6. Malformed JSON
    const malformed = await post(null, { raw: "{not valid json" });
    check("malformed JSON is rejected (400)", malformed.status === 400);

    // 7. Rate limiting: one visitor, one request more than the limit.
    //    An empty payload is rejected by validation, so nothing is stored.
    const limitedVisitor = newVisitor("limited");
    const statuses: number[] = [];
    let lastHeaders: Headers | undefined;
    for (let attempt = 0; attempt <= rateLimitMax; attempt += 1) {
      const response = await post({}, { visitor: limitedVisitor });
      statuses.push(response.status);
      lastHeaders = response.headers;
    }
    check(
      `requests 1..${rateLimitMax} are processed (400 for empty payload)`,
      statuses.slice(0, rateLimitMax).every((status) => status === 400),
      `got ${statuses.join(", ")}`,
    );
    check(
      `request ${rateLimitMax + 1} is rate limited (429)`,
      statuses[rateLimitMax] === 429,
      `got ${statuses.join(", ")}`,
    );
    check(
      "rate limited response includes a Retry-After header",
      Boolean(lastHeaders?.get("retry-after")),
    );
  } catch (error) {
    failed += 1;
    console.error("\nCould not complete the tests. Is the server running?");
    console.error(error);
  } finally {
    // Remove everything this script created.
    await prisma.contactMessage.deleteMany({
      where: {
        email: { startsWith: "api-test-", endsWith: "@example.com" },
      },
    });
    await prisma.$disconnect();
  }

  console.log(`\n${passed} passed, ${failed} failed`);
  process.exitCode = failed > 0 ? 1 : 0;
}

main();