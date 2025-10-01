import StoresListingPageTemplate from "@/templates/stores/StoresListingPage";
import { GoogleMapsProvider } from "@dxp-feed/google-map";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: `Store Locator | ${process.env.NEXT_PUBLIC_DEFAULT_BANNER} Inc.`,
  description: `Locate your nearest ${process.env.NEXT_PUBLIC_DEFAULT_BANNER} store fast and easy! Use our Store Locator to find hours, directions, and special deals at ${process.env.NEXT_PUBLIC_DEFAULT_BANNER} stores near you today.`,
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_BASE_URL}/store-locator`,
  },
};

export default function Stores() {
  return <GoogleMapsProvider
            apiKey={process.env.NEXT_PUBLIC_GOOGLE_API_KEY as string}
          >
            <StoresListingPageTemplate />
          </GoogleMapsProvider>;
}
