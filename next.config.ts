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
      {
        // Merino Tech 250 Dark Charcoal thumbnail only.
        // Owner-reported authorization confirmed 2026-12-08 (no written license claimed).
        protocol: "https",
        hostname: "merino.tech",
        port: "",
        pathname: "/cdn/shop/files/M_Set-250_DarkCharcoal-1.webp",
        search: "?v=1795426237&width=600",
      },
      {
        // VITILAN H5 clean gallery16 thumbnail only.
        // Owner-reported authorization confirmed 2026-12-08 (no written license claimed).
        protocol: "https",
        hostname: "cdn.shopify.com",
        port: "",
        pathname: "/s/files/1/0624/2500/6258/files/a_4ff778ab-ad38-4883-a5cd-1f8e8c7ebf48.jpg",
        search: "?v=1772435453&width=600",
      },
      {
        // Yose Power A3pro kit thumbnail only.
        // Owner-reported authorization confirmed 2026-12-08 (no written license claimed).
        protocol: "https",
        hostname: "yosepower.com",
        port: "",
        pathname: "/cdn/shop/files/E-BikeConversionKit36V250W28RearCassetteMotorKitwith36V7AhBottleBatterySamungCellandIntegratedTorquePASSensorModelA3pro-1.jpg",
        search: "?v=1747471387&width=600",
      },
      {
        // BERNY AMT163MS-B1 thumbnail only.
        // Owner-reported authorization confirmed 2026-12-19 (no written license claimed).
        protocol: "https",
        hostname: "cdn.shopify.com",
        port: "",
        pathname: "/s/files/1/0574/1333/7297/files/AMT163MS-B1.webp",
        search: "?v=1742191075&width=600",
      },
      {
        // SVBONY SV580 OTA thumbnail only.
        // Owner-reported authorization confirmed 2026-12-19 (no written license claimed).
        protocol: "https",
        hostname: "res.svbony.com",
        port: "",
        pathname: "/s_file/20260911/1_20260911174446_0638.webp",
        search: "",
      },
      {
        // WTFudge UK Pick 1 thumbnail only.
        // Owner-reported authorization confirmed 2026-12-19 (no written license claimed).
        protocol: "https",
        hostname: "cdn.shopify.com",
        port: "",
        pathname: "/s/files/1/1125/2694/files/IMG_7160.jpg",
        search: "?v=1793864530&width=600",
      },
      {
        // WTFudge UK Pick 2 thumbnail only.
        // Owner-reported authorization confirmed 2026-12-19 (no written license claimed).
        protocol: "https",
        hostname: "cdn.shopify.com",
        port: "",
        pathname: "/s/files/1/1125/2694/products/image_8a4b58dd-db17-4381-a2eb-0644dc5e59dd.jpg",
        search: "?v=1636034123&width=600",
      },
      {
        // WTFudge UK Pick 3 thumbnail only.
        // Owner-reported authorization confirmed 2026-12-19 (no written license claimed).
        protocol: "https",
        hostname: "cdn.shopify.com",
        port: "",
        pathname: "/s/files/1/1125/2694/products/image_07bbbcf9-c284-4c3b-8e4c-8b575f76ccb6.jpg",
        search: "?v=1635633125&width=600",
      },
      {
        // WTFudge UK Pick 4 thumbnail only.
        // Owner-reported authorization confirmed 2026-12-19 (no written license claimed).
        protocol: "https",
        hostname: "cdn.shopify.com",
        port: "",
        pathname: "/s/files/1/1125/2694/files/15EC42A8-071B-437D-BFF5-6EB72F848EAB.jpg",
        search: "?v=1758902893&width=600",
      },
      {
        // WTFudge UK Pick 5 thumbnail only.
        // Owner-reported authorization confirmed 2026-12-19 (no written license claimed).
        protocol: "https",
        hostname: "cdn.shopify.com",
        port: "",
        pathname: "/s/files/1/1125/2694/files/028D0E7B-2800-4200-8C86-7D8397A603E0.jpg",
        search: "?v=1789375340&width=600",
      },
      {
        // Bodywel F20 Pro Green thumbnail only.
        // Owner-reported authorization confirmed 2026-12-22 (no written license claimed).
        protocol: "https",
        hostname: "cdn.shopify.com",
        port: "",
        pathname: "/s/files/1/0642/5296/9050/files/4_3.png",
        search: "?v=1787121152&width=600",
      },
      {
        // Bodywel T16 Pro Black thumbnail only.
        // Owner-reported authorization confirmed 2026-12-22 (no written license claimed).
        protocol: "https",
        hostname: "cdn.shopify.com",
        port: "",
        pathname: "/s/files/1/0642/5296/9050/files/9_865b6dac-831c-4754-971d-1f40ec7de0c4.png",
        search: "?v=1787120304&width=600",
      },
      {
        // Yose Power 28" Rear Cassette 250W + 18Ah thumbnail only.
        // Owner-reported authorization confirmed 2026-12-08 (no written license claimed).
        protocol: "https",
        hostname: "cdn.shopify.com",
        port: "",
        pathname: "/s/files/1/0378/5506/8295/files/E-Bike_Conversion_Kit_36V_250W_28_Rear_Motor_Kit_for_Cassette_with_36V_18Ah_Battery_and_Charger-1_eaac853e-48c6-4f8f-b91d-abf747c4a862.jpg",
        search: "?v=1782805359&width=600",
      },
      {
        // Yose Power 28" Rear Freewheel 250W + 18Ah thumbnail only.
        // Owner-reported authorization confirmed 2026-12-08 (no written license claimed).
        protocol: "https",
        hostname: "cdn.shopify.com",
        port: "",
        pathname: "/s/files/1/0378/5506/8295/files/E-BikeConversionKit36V250W28RearMotorKitforFreewheelwith36V18AhBatteryandCharger-1.jpg",
        search: "?v=1720512433&width=600",
      },
      {
        // Yose Power 26" Front Hub 250W + 18Ah thumbnail only.
        // Owner-reported authorization confirmed 2026-12-08 (no written license claimed).
        protocol: "https",
        hostname: "cdn.shopify.com",
        port: "",
        pathname: "/s/files/1/0378/5506/8295/files/E-BikeConversionKit36V250WFrontMotorKit26withHL136V18AhBatteryHubMotorDIY-1.jpg",
        search: "?v=1739861334&width=600",
      },
      {
        // Yose Power 28" Front R1 Rack 250W + 13Ah thumbnail only.
        // Owner-reported authorization confirmed 2026-12-08 (no written license claimed).
        protocol: "https",
        hostname: "cdn.shopify.com",
        port: "",
        pathname: "/s/files/1/0378/5506/8295/files/6391ace427ade714b70fb966024ae804.jpg",
        search: "?v=1725951133&width=600",
      },
      {
        // Yose Power 28" Rear Cassette 350W + 13Ah thumbnail only.
        // Owner-reported authorization confirmed 2026-12-08 (no written license claimed).
        protocol: "https",
        hostname: "cdn.shopify.com",
        port: "",
        pathname: "/s/files/1/0378/5506/8295/files/E-BikeConversionKit36V350W28RearMotorKitforCassettewith36V13AhBatteryandCharger-1.jpg",
        search: "?v=1740115940&width=600",
      },
      {
        // Yose Power 36V 18Ah Hailong-MIX Battery thumbnail only.
        // Owner-reported authorization confirmed 2026-12-08 (no written license claimed).
        protocol: "https",
        hostname: "cdn.shopify.com",
        port: "",
        pathname: "/s/files/1/0378/5506/8295/files/36V18AhE-BikeLi-ionBatteryHailong-MIXwith5Gold-PlatedRoundPlugreplaceforYOSEPOWER13AhHailongBattery-1.png",
        search: "?v=1721807904&width=600",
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
