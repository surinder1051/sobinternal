import { SiteContainer } from "@/components/Container";
import ImageWrapper from "@/components/ImageWrapper";
import { AemHost } from "@/utils/constant";
import { Box } from "@dxp-feed/ui/Box";
import { Separator } from "@dxp-feed/ui/Separator";
import Link from "@/components/Link";
import React from "react";
import { RenderHTML } from "@/helpers/ServerFuncytions";

interface GiftCard {
  src: string;
  alt: string;
  link?: string;
}

const LogosGiftCard: any = (props?: any) => {
  const data = props?.props || {};
  const logosData = data?.logoimages || [];
  if (!data || Object.keys(data).length === 0) {
    return null;
  }
  return (
    <SiteContainer>
      <Box>
        {data.description && (
          <Box className="mb-6">
            <Box
              as="div"
              className="text-center [&>p>b]:font-bold [&_br]:lg:block [&_br]:hidden lg:max-w-full max-w-[680px] mx-auto"
            >{RenderHTML(data?.description)}</Box>
          </Box>
        )}

        {Array.isArray(logosData) && logosData.length > 0 && (
          <Box className="flex flex-wrap justify-center gap-6">
            {logosData.map((card: any, index: number) => (
              <Link
                key={index + "key"}
                href={card?.link || "#"}
                target={card?.target || "_self"}
                aria-label={card?.ariaLabel || "Logo link"}
              >
                <ImageWrapper
                  src={AemHost + (card.image || "")}
                  alt={card.alt || "Logo"}
                  width={185}
                  height={80}
                />
              </Link>
            ))}
          </Box>
        )}

        <Separator className="bg-grey350 xl:my-12 my-6" />
      </Box>
    </SiteContainer>
  );
};

export default LogosGiftCard;
