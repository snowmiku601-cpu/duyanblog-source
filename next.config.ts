import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  reactStrictMode: true,
  poweredByHeader: false,
  // Spaceship CloudLinux LVE caps entry processes (~30): the default
  // build-time page-data worker pool (one worker per CPU) SIGABRTs with
  // pthread_create failures on shared hosting. Cap workers at 2.
  experimental: {
    cpus: 2,
  },
  images: {
    // Fanttik product thumbnails (owner-approved hotlinking of the brand's own
    // CDN for documented-research roundups; provenance recorded in the draft).
    remotePatterns: [
      {
        protocol: "https",
        hostname: "fanttik.com",
        pathname: "/cdn/shop/files/**",
      },
      {
        // Ottocast product thumbnails (owner-approved hotlinking of the brand's own
        // CDN for documented-research roundups; provenance recorded in the draft).
        protocol: "https",
        hostname: "www.ottocast.com",
        pathname: "/cdn/shop/files/**",
      },
      {
        // Phomemo product thumbnails (owner-approved hotlinking of the brand's own
        // CDN for documented-research roundups; provenance recorded in the draft).
        protocol: "https",
        hostname: "phomemo.com",
        pathname: "/cdn/shop/files/**",
      },
      {
        // Official CMY Cubes photos; provenance and owner-reported permission
        // are recorded in the local roundup claim ledger.
        protocol: "https",
        hostname: "www.cmycubes.com",
        pathname: "/cdn/shop/files/**",
      },
      {
        protocol: "https",
        hostname: "www.cmycubes.com",
        pathname: "/cdn/shop/products/**",
      },
      {
        // Official ProtoArc photos; owner-reported authorization and provenance
        // are recorded in the local roundup claim ledger.
        protocol: "https",
        hostname: "www.protoarc.com",
        pathname: "/cdn/shop/files/**",
      },
      {
        // Official aosu photography; owner-reported authorization is recorded
        // in the local guide claim ledger.
        protocol: "https",
        hostname: "www.aosulife.com",
        pathname: "/cdn/shop/files/**",
      },
      {
        // Official Sonni24 photography; owner-reported authorization is
        // recorded in the local guide claim ledger.
        protocol: "https",
        hostname: "sonni24.de",
        pathname: "/cdn/shop/files/**",
      },
      {
        // Official TST photographs; verified resources and owner-reported
        // authorization are recorded in the new local guide media evidence.
        protocol: "https",
        hostname: "tstebike.com",
        port: "",
        pathname: "/cdn/shop/files/**",
      },
      {
        // Official HALO KNIGHT photographs; verified resources and
        // owner-reported authorization are recorded in the media evidence.
        protocol: "https",
        hostname: "www.haloknights.com",
        port: "",
        pathname: "/cdn/shop/files/**",
      },
      {
        // Official Aurzen photography; verified resources and owner-reported
        // authorization (2026-12-08) are recorded in the local review ledger.
        protocol: "https",
        hostname: "aurzen.com",
        port: "",
        pathname: "/cdn/shop/files/**",
      },
    ],
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(), interest-cohort=()",
          },
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
