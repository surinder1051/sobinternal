import React from "react";
import { SiteContainer } from "@/components/Container";
import { Text } from "@dxp-feed/ui/Text";
import { Box } from "@dxp-feed/ui/Box";
import SceneReward from "./SceneReward";
import { RenderHTML } from "@/helpers/ServerFuncytions";

const ScenePlusReward = (props: any) => {
  const data = props?.props;

  return (
    <Box as="div" className="lgs:pt-12 pt-6">
      <SiteContainer>
        <Box>
          <Box className="flex flex-row items-center justify-center mb-6 lg:mb-8">
            <Text
              as="h2"
              className="text-brandBlack text-2xl font-extrabold leading-normal  uppercase text-center  px-0 4xs:px-4 2xs:px-8 xs:px-14 sm:px-0"
            >
              {data?.title}
            </Text>
          </Box>

          <Box
            as="div"
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6 w-full h-full"
          >
            {Array.isArray(data?.scenerewardcards) &&
              data?.scenerewardcards?.map((item: any) => (
                <Box
                  key={item?.label}
                  className="flex flex-col justify-start w-full h-full items-center text-center gap-6"
                >
                  <Text
                    as="span"
                    className="text-brandWhite font-sans text-xl bg-brandPrimary h-[48px] w-[48px] flex items-center justify-center rounded-full"
                  >
                    {item?.label}
                  </Text>
                  <Box className="flex gap-2 flex-col">
                    <Text
                      as="h3"
                      className="text-xl lgs:text-lg 2lg:text-xl text-brandBlack font-extrabold"
                    >
                      {item?.heading}
                    </Text>

                    <Text
                      as="p"
                      className="font-normal text-body text-brandBlack [&>p]:max-w-[410px] [&>p]:pb-2 last:[&_p]:pb-0
                      [&>p>a]:whitespace-nowrap [&>p>a]:underline [&>p>a]:leading-normal
                       hover:[&>p>a]:no-underline [&>p>a]:text-purple300"
                    >{RenderHTML( item?.description)}</Text>
                  </Box>
                </Box>
              ))}
          </Box>
        </Box>
      </SiteContainer>
      <SceneReward data={data} />
    </Box>
  );
};

export default ScenePlusReward;
