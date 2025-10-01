import React from "react";
import { SiteContainer } from "@/components/Container";
import { Row } from "@dxp-feed/ui/Row";
import { Columns } from "@dxp-feed/ui/Columns";
import { Text } from "@dxp-feed/ui/Text";
import { Box } from "@dxp-feed/ui/Box";
import { Button } from "@dxp-feed/ui/Button";
import ImageWrapper from "@/components/ImageWrapper";
import Link from "@/components/Link";
import { AemHost } from "@/utils/constant";
import { RenderHTML } from "@/helpers/ServerFuncytions";
interface DownloadAppProps {
  title?: string;
  description?: string;
  qrimage?: string;
  qrimagealt?: string;
  appleimage?: string;
  appleimagealt?: string;
  appstorelink?: string;
  appletarget?: string;
  applelarialabel?: string;
  googleimage?: string;
  googleimagealt?: string;
  googleplaylink?: string;
  googleplaytarget?: string;
  googleplayarialabel?: string;
  downloadMessage?: string;
  [key: string]: any;
}
const DownloadApp: React.FC<{ props?: DownloadAppProps }> = ({ props }) => {
  if (!props) return null;

  const {
    title = "Default Title",
    description = "<p>Default description.</p>",
    qrimage = "/default-qr.png",
    appleimage = "/default-apple.svg",
    googleimage = "/default-google.svg",
    downloadMessage = "Download the app today.",
  } = props;

  return (
    <Box as="div" className="bg-grey100 lgs:py-12 py-6">
      <SiteContainer>
        <Box as="div">
          <Row className="flex items-center">
            {/* Left Column (Text) */}
            <Columns className="col-12 col-md-6 flex items-center justify-center md:justify-start">
              <Box
                as="div"
                className="flex flex-col gap-4 xl:gap-5 text-center md:text-left w-full 3xs:max-w-[400px] md:max-w-[500px]"
              >
                {/* Title */}
                <Text as="h2" className="text-2xl text-brandBlack font-sans">
                  {title}
                </Text>

                {/* Description */}
                <Text
                  as="p"
                  className="text-body text-brandBlack font-normal w-full  
                   3xs:m-auto md:mx-0  [&>p]:m-auto  sm:[&>p]:mx-0 [&>p>br]:hidden  [&>p:first-child]:max-w-[220px]  sm:[&>p:first-child]:max-w-full 
                    [&>p>a:last-child]:max-w-full  sm:[&>p>br]:block
                    [&>p]:pb-0 md:[&>p]:pb-5 last:[&_p]:pb-0 
                    [&>p>a]:underline [&_p>a]:leading-normal
                    [&>p>a]:hover:no-underline [&>p>a]:text-brandSecondary [&>p>a]:pl-1 [&>p>a]:whitespace-nowrap [&>p>a:last-child]:inline-block md:[&>p>a:last-child]:block lgs:[&>p>a:last-child]:inline-block  lg:[&>p:last-child]:inline-block [&>p:last-child]:block"
                >{RenderHTML(description)}</Text>
                <Button
                  className="md:hidden block max-w-[200px] h-[40px] mx-auto !text-body text-brandWhite
                   font-normal !px-[25.5px] !rounded-[100px] flex-auto sm:flex-none"
                  aria-label="Learn More"
                >
                  Learn More
                </Button>
              </Box>
            </Columns>

            {/* Right Column (QR + Download Links) */}
            <Columns className="col-12 col-md-6 flex items-center justify-center min-h-full">
              <Box
                as="div"
                className="relative mx-auto flex justify-center items-center flex-col"
              >
                {/* QR Code Image */}
                <ImageWrapper
                  src={AemHost + qrimage}
                  height={256}
                  width={256}
                  className="hidden md:block max-w-[115px] lg:max-w-[256px]"
                  alt={props?.qrimagealt || ""}
                />

                {/* Download Message */}
                <Text
                  as="p"
                  className="text-body text-brandBlack font-normal pt-4 pb-[10px] sm:py-2 px-4 sm:px-0"
                >
                  {downloadMessage}
                </Text>

                {/* App Store & Google Play Links */}
                <Box as="div" className="flex flex-row gap-3">
                  <Link
                    href={props?.appstorelink || "#"}
                    target={props?.appletarget || "_self"}
                    aria-label={props?.applelarialabel}
                  >
                    <ImageWrapper
                      src={AemHost + appleimage}
                      height={40}
                      width={120}
                      alt={props?.appleimagealt || ""}
                    />
                  </Link>
                  <Link
                    href={props?.googleplaylink || "#"}
                    target={props?.googleplaytarget || "_self"}
                    aria-label={props?.googleplayarialabel}
                  >
                    <ImageWrapper
                      src={AemHost + googleimage}
                      height={40}
                      width={120}
                      alt={props?.googleimagealt || ""}
                    />
                  </Link>
                </Box>
              </Box>
            </Columns>
          </Row>
        </Box>
      </SiteContainer>
    </Box>
  );
};

export default DownloadApp;
