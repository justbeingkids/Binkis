import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,

  // Shopify's App Proxy forwards to our URL with a trailing slash when the
  // storefront calls the proxy root (/apps/binkis -> /api/loyalty/proxy/).
  // Next's default is to answer that with a 308 to the slashless path, and a
  // 308 is the one thing an App Proxy call cannot survive: the browser on
  // binkis.com follows it to binkis.vercel.app directly, which is off the
  // proxied origin, and lands on a 404 instead of the customer's balance.
  //
  // So: stop redirecting, and route the slashed form to the handler instead.
  // Both are needed. skipTrailingSlashRedirect only removes the 308; without
  // the rewrite the slashed path has nothing to match. The rewrite alone
  // never runs, because the redirect happens before rewrites.
  skipTrailingSlashRedirect: true,
  async rewrites() {
    return {
      beforeFiles: [{ source: "/api/loyalty/proxy/", destination: "/api/loyalty/proxy" }],
      afterFiles: [],
      fallback: [],
    };
  },
};

export default nextConfig;
