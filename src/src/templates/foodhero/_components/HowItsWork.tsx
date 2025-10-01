import React from "react";
import { SiteContainer } from "@/components/Container";
import { Text } from "@dxp-feed/ui/Text";
import { Box } from "@dxp-feed/ui/Box";
import { AemHost } from "@/utils/constant";
import ImageWrapper from "@/components/ImageWrapper";

const HowItsWork = ({ props }: any) => {
  if (!props || !props.iconslist) return null;

  return (
    <Box
      as="div"
      className="lgs:py-12 py-6"
      style={{ backgroundColor: "#fff" }}
    >
      <SiteContainer>
        <Box>
          <Box className="flex flex-row items-center justify-center mb-6 lg:mb-8">
            <Text
              as="h2"
              className="text-brandBlack text-2xl font-sans leading-normal"
            >
              {props.heading || "How does it work?"}
            </Text>
          </Box>

          <Box
            as="div"
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-4 gap-6 w-full"
          >
            {props.iconslist.map((item: any, index: number) => (
              <Box
                as="div"
                key={index}
                className="py-1 flex flex-col justify-center w-full h-full"
              >
                <Box
                  as="div"
                  className="rounded-xl p-8 lgs:p-4 xl:p-8 relative overflow-hidden bg-grey100 h-full w-full"
                >
                  <Box
                    as="div"
                    className="flex flex-col gap-6 justify-center items-center"
                  >
                    <Box
                      as="div"
                      className="h-[105px] w-[105px] [&>img]:w-full [&>img]:h-full bg-brandPrimary flex items-center justify-center p-[4px] rounded-full"
                    >
                      {item.image && (
                        <ImageWrapper
                          src={AemHost + item.image}
                          alt={item.imagealt || item.label}
                          width={40}
                          height={40}
                          className="max-w-[40px]"
                        />
                      )}
                    </Box>
                    <Text
                      as="h3"
                      className="text-xl lgs:text-lg xl:text-xl text-brandBlack font-sans text-center px-6"
                    >
                      {item.label}
                    </Text>
                  </Box>
                </Box>
              </Box>
            ))}
          </Box>
        </Box>
      </SiteContainer>
    </Box>
  );
};

export default HowItsWork;
