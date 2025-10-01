import type { Metadata } from "next";
import Script from "next/script";
import "@dxp-feed/ui/styles.css";
import "@/styles/globals.css";
import { Box } from "@dxp-feed/ui/Box";
import RobotsMeta from "@/components/RobotsMeta";
import { fontello, montserrat, neodisplay, poppins } from "@/utils/fonts";
import { headers } from "next/headers";

const faviconPath = "/favicon.ico";

export const metadata: Metadata = {
  title: "Homepage - Sobeys Inc.",
  description: "Home page",
  icons: {
    icon: faviconPath,
    shortcut: faviconPath,
  },
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const sitePath = process.env.NEXT_PUBLIC_MERCHANT_IDENTIFIER;
  const siteClass = sitePath ? `site-${sitePath}` : "";

  const headersList = await headers();
  const userAgent = headersList.get("user-agent") || "";
  const isIOSOnServer = /iPad|iPhone|iPod/.test(userAgent);

  const initialViewportContent = isIOSOnServer
    ? "width=device-width, initial-scale=1, maximum-scale=1.0, user-scalable=0"
    : "width=device-width, initial-scale=1, maximum-scale=2.0";

  return (
    <html lang="en">
      <head>
        <script src="/assets/iga_cmn.js" async={false} />
        <meta name="viewport" content={initialViewportContent} />
        <link rel="preload" as="image" href="/dummy-slider-image.avif" type="image/avif"/>
        <link
          rel="preload"
          as="image"
          href="/offers/just-for-you-bg.avif"
          type="image/avif"
        />
        {/* <ViewportMetaUpdater /> */}
        <RobotsMeta />
        <link rel="icon" type="image/x-icon" href="/favicon.ico" />
        {/* Usersnap */}
        {process.env.NEXT_PUBLIC_USERSNAP_API_KEY &&
          process.env.NEXT_PUBLIC_USERSNAP_ENABLE === "true" && (
            <>
              <Script
                src={`https://widget.usersnap.com/global/load/${process.env.NEXT_PUBLIC_USERSNAP_API_KEY}?onload=onUsersnapLoad`}
                strategy="afterInteractive"
              />
              <Script id="usersnap-init" strategy="afterInteractive">
                {`window.onUsersnapLoad = function(api) { api.init(); }`}
              </Script>
            </>
          )}

        {/* New Relic */}
        <Script
          data-nscript="afterInteractive"
          src="/newrelic.js"
          async
          type="text/javascript"
          data-newrelic-account-id={process.env.NEXT_PUBLIC_NEWRELIC_ACCOUNT_ID}
          data-newrelic-trust-key={process.env.NEXT_PUBLIC_NEWRELIC_TRUST_KEY}
          data-newrelic-agent-id={process.env.NEXT_PUBLIC_NEWRELIC_AGENT_ID}
          data-newrelic-license-key={
            process.env.NEXT_PUBLIC_NEWRELIC_LICENSE_KEY
          }
          data-newrelic-application-id={
            process.env.NEXT_PUBLIC_NEWRELIC_APPLICATION_ID
          }
        />
      </head>
      <body
        className={`${fontello.variable} ${poppins.variable} ${poppins.className} ${montserrat.variable} ${neodisplay.variable} ${siteClass}`}
      >
        <Box as="div" className="skipToContent" role="complementary">
          <a
            href="#start-of-content"
            tabIndex={0}
            aria-label="Skip to main content"
          >
            Skip to content
          </a>
        </Box>
        {children}
      </body>
    </html>
  );
}
