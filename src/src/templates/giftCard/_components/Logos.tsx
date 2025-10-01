import { SiteContainer } from "@/components/Container";
import ImageWrapper from "@/components/ImageWrapper";
import { AemHost } from "@/utils/constant";
import { Box } from "@dxp-feed/ui/Box";
import { Separator } from "@dxp-feed/ui/Separator";
import Link from "@/components/Link";
import React from "react";
import { RenderHTML } from "@/helpers/ServerFuncytions";

const LogosGiftCard = ({ props }: any) => {
  return (
    <>
      {props && (
        <SiteContainer className="lg:mt-12 mt-6">
          <Box>
            {props?.description && (
              <Box className="mb-6">
                <Box
                  as="div"
                  className="text-center font-bold [&_br]:xl:block [&_br]:hidden xl:max-w-full max-w-[680px] mx-auto"
                >{RenderHTML( props?.description)}</Box>
              </Box>
            )}

            {Array.isArray(props?.logoimages) && props?.logoimages.length > 0 && (
              <Box className="flex flex-wrap justify-center gap-6">
                {props?.logoimages?.map((card: any, index: number) => (
                  <Link
                    key={index + "key"}
                    href={card?.link || "#"}
                    target={card?.target}
                    aria-label={card?.ariaLabel || "Logo link"}
                  >
                    {card?.image && (
                      <ImageWrapper
                        src={AemHost + (card?.image || "")}
                        alt={card?.alt || card?.ariaLabel}
                        width={185}
                        height={80}
                      />
                    )}
                  </Link>
                ))}
              </Box>
            )}

            <Separator className="bg-grey350 xl:my-12 my-6" />
          </Box>
        </SiteContainer>
      )}
    </>
  );
};
export default LogosGiftCard;
