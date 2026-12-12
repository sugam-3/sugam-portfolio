import type { NextConfig } from "next";

const isProduction = process.env.NODE_ENV === "production";

// CONTENT SECURITY POLICY: a list of where the browser may load things from.
// 'self' means "only from this website". The development server needs looser
// rules (live reload), so we only turn this policy on for the real site.
const contentSecurityPolicy = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'", // Next.js and our theme script use inline code
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self' data:",
  "connect-src 'self'",
  "object-src 'none'", // no plugins
  "base-uri 'self'", // blocks injected <base> tags
  "form-action 'self'", // forms may only submit to this site
  "frame-ancestors 'none'", // nobody may embed this site in a frame
].join("; ");

const securityHeaders = [
  ...(isProduction
    ? [{ key: "Content-Security-Policy", value: contentSecurityPolicy }]
    : []),
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
  },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
];

const nextConfig: NextConfig = {
  /* config options here */

  // Do not advertise "X-Powered-By: Next.js" in every response.
  poweredByHeader: false,

  // Send the security headers with every page and file.
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },

  // This block connects Tailwind CSS to your stylesheets. Keep it.
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;