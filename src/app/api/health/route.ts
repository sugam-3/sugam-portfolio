import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

// Always run on each request. A health check must reflect the CURRENT state,
// not a result remembered from build time.
export const dynamic = "force-dynamic";

// A Route Handler: a backend endpoint. Visiting GET /api/health runs this.
export async function GET() {
  try {
    await prisma.$queryRaw`SELECT 1`;
    return NextResponse.json({ status: "ok", database: "connected" });
  } catch (error) {
    // Log the details on the SERVER, but send the visitor a vague message.
    // Never expose database errors to the public: they can reveal secrets.
    console.error("Health check failed:", error);
    return NextResponse.json(
      { status: "error", database: "unreachable" },
      { status: 503 },
    );
  }
}