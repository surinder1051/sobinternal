import type { NextConfig } from "next";
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin();

const productImageDomains =
  process.env.NEXT_PUBLIC_PRODUCT_IMAGES_URL?.split(",") || [];
const obfuscatorOptions = require("./code-options");
const withNextJsObfuscator = require("nextjs-obfuscator")(obfuscatorOptions, {
  enabled: "detect",
  log: true,
  patterns: [
    "./src/**/*.(js|jsx|ts|tsx)",
  ],
  exclude: [
    './node_modules/**',
    './public/**',
    './src/app/api/**',
    './src/**/server/**'
  ],
  obfuscateFiles: {
    buildManifest: false,
    ssgManifest: false,
    webpack: false,
    additionalModules: ["es6-object-assign"],
  },
});

const nextConfig: NextConfig = withNextJsObfuscator({
  productionBrowserSourceMaps: true,
  serverExternalPackages: ["sequelize"],
  trailingSlash: false,
  compress: false,
  compiler: {
    removeConsole: process.env.NEXT_PUBLIC_APP_ENV == 'Prod'
  },
  eslint: {
    // Warning: This allows production builds to successfully complete even if
    // your project has ESLint errors.
    ignoreDuringBuilds: true,
  },
  images: {
    domains: process.env.NEXT_PUBLIC_WHITELISTING_DOMAINS?.split(","),
    remotePatterns: [
      {
        protocol: process.env.NEXT_PUBLIC_PROTOCOL as "https",
        hostname: process.env.NEXT_PUBLIC_EDAM_AZURE_URL ?? "",
        pathname: process.env.NEXT_PUBLIC_PATHNAME ?? "",
      },
      {
        protocol: process.env.NEXT_PUBLIC_PROTOCOL as "https",
        hostname: process.env.NEXT_PUBLIC_MEDIA_SOBEYS_URL ?? "",
        pathname: process.env.NEXT_PUBLIC_PATHNAME ?? "",
      },
      {
        protocol: process.env.NEXT_PUBLIC_PROTOCOL as "https",
        hostname: process.env.NEXT_PUBLIC_IMAGE_DOMAIN ?? "",
        pathname: process.env.NEXT_PUBLIC_PATHNAME ?? "",
      },
      {
        protocol: process.env.NEXT_PUBLIC_PROTOCOL as "https",
        hostname: process.env.NEXT_PUBLIC_AEM_IMAGE_API_URL ?? "",
        pathname: process.env.NEXT_PUBLIC_PATHNAME ?? "",
      },
      ...productImageDomains.map((domain) => ({
        protocol: (process.env.NEXT_PUBLIC_PROTOCOL as "https") || "https",
        hostname: domain.trim(),
        pathname: process.env.NEXT_PUBLIC_PATHNAME ?? "",
      })),
    ],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384, 500, 750, 850, 1300],
    formats: ['image/avif'],
    minimumCacheTTL: 2678400, // 31 days
    dangerouslyAllowSVG: true,
  },
  staticPageGenerationTimeout: 900,
  reactStrictMode: false,
  experimental: {
    serverActions: {
      // Allow all origins for server actions
      allowedOrigins: ["*"],
      // Allow all forwarded hosts for server actions
    },
  },
  // i18n: {
  //   locales: ["en"],
  //   defaultLocale: "en",
  // },
  redirects: async () => [
    {
      source: "/docs/PatientConcernPoster.pdf",
      destination: `https://${process.env.NEXT_PUBLIC_AEM_IMAGE_API_URL}/content/dam/empire/${(process.env.NEXT_PUBLIC_DEFAULT_BANNER ?? "").toLowerCase()}/assets/documents/PatientConcernPoster-up.pdf`,
      permanent: true,
    },
    {
      source: "/articles/page/:path*",
      destination: "/articles/",
      permanent: true,
    },
    {
      source: "/recipe-tag/:tagPath/page/:pagePath*",
      destination: "/recipes/",
      permanent: true,
    },
    {
      source: "/products/page/:path*",
      destination: "/products/",
      permanent: true,
    },
    {
      source: "/scene-scotiabank-visa-partnership",
      destination: "/sceneplus",
      permanent: true,
    },
    {
      source: "/docs/Easy_Entertaining_Price_List_Sobeys_Oct_2024.pdf",
      destination: "/",
      permanent: true,
    },
    {
      source: "/articles/whats-season-guide-canadian-produce-ontario",
      destination: "/articles/whats-season-guide-canadian-produce-east",
      permanent: true,
    },
    {
      source: "/meat",
      destination: "/products/category/Meat",
      permanent: true,
    },
    {
      source: "/gluten-free",
      destination: "/products/category/Bread__and__Bakery/Gluten-Free__Baked__Goods",
      permanent: true,
    },
    {
      source: "/artisan-bread",
      destination: "/products/category/Bread__and__Bakery",
      permanent: true,
    },
    {
      source: "/baby",
      destination: "/products/category/Baby",
      permanent: true,
    },
    {
      source: "/produce",
      destination: "/products/category/Fresh__Fruits__&__Vegetables",
      permanent: true,
    },
    {
      source: "/pet",
      destination: "/products/category/Pets",
      permanent: true,
    },
    {
      source: "/grilling_quiz/plant-based-burgers",
      destination: "/",
      permanent: true,
    }

  ],
});

export default withNextIntl(nextConfig);

