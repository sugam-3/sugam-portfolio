import { NextResponse } from "next/server";

// Always run on each request. A health check must reflect the CURRENT state,
// not a result remembered from build time.
export const dynamic = "force-dynamic";

// A Route Handler: visiting GET /api/health answers "ok" if the site is
// running. Monitoring tools and deployment scripts can call it.
export async function GET() {
  return NextResponse.json({ status: "ok" });
}