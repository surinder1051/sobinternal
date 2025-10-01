import "@dxp-feed/ui/styles.css";
import "@/styles/globals.css";
import ReduxProvider from "@/utils/redux/ReduxProvider";
import { GigyaProvider } from "@dxp-feed/gigya";
import CdpSdk from "@/components/CDP";
import DataLayer from "@/components/DataLayer";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import RmnScript from "@/components/RmnScript";
import Decorator from "@/helpers/decorator";
import SceneScriptAddons from "@/helpers/scenePlusAddons";
import GigyaAddons from "@/helpers/gigyaScripts";
// import { NextStepProvider } from "nextstepjs";
// import TourManager from "@/guide/TourManager";


export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
   const [header, footer] = await Promise.all([Header(), Footer()])
  return (
    <>
    {/* <NextStepProvider> */}
      <ReduxProvider>
        <DataLayer />
        <RmnScript />
        <Decorator />
        <SceneScriptAddons />
        <GigyaAddons />
        <CdpSdk />
        <GigyaProvider
          apiKey={process.env.NEXT_PUBLIC_GIGYA_API_KEY as string}
          domain={process.env.NEXT_PUBLIC_GIGYA_URL as string}
        >
          {/* <TourManager> */}
          {/* <div className="h-screen flex flex-col"> */}
          {header}
          <div id="start-of-content" role="main">
            {children}
          </div>
          {footer}
          {/* </div> */}
          {/* </TourManager> */}
        </GigyaProvider>
      </ReduxProvider>
      {/* </NextStepProvider> */}
    </>
  );
}
