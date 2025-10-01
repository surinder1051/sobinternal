"use client";

import { Card } from "@dxp-feed/ui/Card";

import { Text } from "@dxp-feed/ui/Text";

import { Box } from "@dxp-feed/ui/Box";

import ImageWrapper from "@/components/ImageWrapper";

import { AemHost } from "@/utils/constant";

import { SiteContainer } from "@/components/Container";

import Link from "@/components/Link";

import { Button } from "@dxp-feed/ui";

import { RenderHTML } from "@/helpers/ServerFuncytions";
import { useEffect, useState } from "@/utils/hooks/reactUseCustomHooks";

const gridLength: any = {
  "aemCol-12-12": 1,
  "aemCol-6-6": 2,
  "aemCol-all-4": 3,
  "aemCol-all-3": 4,
  "aemCol-all-2": 5,
};

export const VoliaSobeysCard = (props?: any) => {
  const CardsVoila = props?.props;
  const iconsList = CardsVoila?.iconslist || [];
  const [screenSize, setScreenSize] = useState("mobile");

  useEffect(() => {
    const updateSize = () => {
      const width = window.innerWidth;

      if (width >= 1024) setScreenSize("desktop");
      else if (width >= 768) setScreenSize("tablet");
      else setScreenSize("mobile");
    };

    updateSize();

    window.addEventListener("resize", updateSize);

    return () => window.removeEventListener("resize", updateSize);
  }, []);
  if (!iconsList?.length) return null;
  let columnsStyle = {};
  let isFlexLayout = false;

  const cardCount = props?.multicards?.length || 0;

  const colCount =
    screenSize === "desktop"
      ? gridLength[props?.columntype] || 1
      : screenSize === "tablet"
        ? 3
        : 1;

  if (cardCount === 1) {
    // Use flex layout for 1 card

    isFlexLayout = true;
  } else {
    // Use grid layout for 2+ cards

    columnsStyle = {
      gridTemplateColumns: `repeat(${colCount}, minmax(0, 1fr))`,
    };
  }

  return (
    <Box
      className="lg:py-12 py-6"
      style={{ background: CardsVoila?.themeBgColor }}
    >
      <SiteContainer>
        <Box
          as="div"
          // className="lg:gap-8 gap-4 flex flex-col items-center justify-center"
          className={`${isFlexLayout ? "flex justify-center items-center" : "grid gap-6"}`}
        >
          {CardsVoila?.heading && (
            <Text
              as="h2"
              className="font-sans text-2xl text-center"
              style={{ color: CardsVoila?.textColor }}
            >
              {RenderHTML(CardsVoila?.heading)}
            </Text>
          )}

          {CardsVoila?.description && (
            <Text
              as="p"
              className="text-center text-body [&>p]:mb-6 [&>h3]:text-3xl [&>h3]:mb-6 [&>p>a]:text-brandSecondary  [&>p>a]:underline  hover:[&>p>a]:no-underline [&>h3>b]:text-3xl"
              style={{ color: CardsVoila?.textColor }}
            >
              {RenderHTML(CardsVoila?.description)}
            </Text>
          )}

          <Box
            className={`lg:grid justify-center flex flex-wrap lg:grid-cols-${gridLength[CardsVoila?.columntype]} gap-6 w-full`}
          >
            {iconsList?.map((item: any, index: number) => (
              <Card
                key={index + "key"}
                className="relative shadow lg:w-auto w-full md:max-w-[calc(33.33%-20px)] lg:!max-w-none"
              >
                <Box
                  // className="flex flex-col justify-center items-center gap-2  p-6 md:p-8"
                  className={`h-full text-center relative p-8 ${isFlexLayout ? "sm:min-w-[342px] min-w-full" : ""}`}
                  style={{ background: item?.bgColorCode }}
                >
                  {item?.image && (
                    <Box
                      as="div"
                      className="mb-4 flex items-center justify-center mx-auto"
                    >
                      <ImageWrapper
                        src={AemHost + item?.image}
                        alt={item?.imagealt || "Icon"}
                        height={105}
                        width={130}
                      />
                    </Box>
                  )}
                  <Box className="flex flex-col items-center text-center">
                    {item?.label && (
                      <Text
                        as="h3"
                        className="font-sans w-auto xl:max-w-80 mb-2 text-xl"
                      >
                        {item.label}
                      </Text>
                    )}

                    {item?.description && (
                      <Text
                        as="p"
                        className="w-auto xl:max-w-90 text-body font-normal"
                      >
                        {RenderHTML(item?.description)}
                      </Text>
                    )}
                  </Box>
                </Box>
              </Card>
            ))}
          </Box>
          <Text
            as="p"
            className="text-center [&>p]:text-body [&>p>a]:text-brandSecondary hover:[&>p>a]:no-underline [&>p>a]:underline"
            style={{ color: CardsVoila?.textColor }}
          >
            {RenderHTML(CardsVoila?.bottomdesc)}
          </Text>

          {CardsVoila?.linktitle1 && (
            <Button className="text-brandWhite max-w-max" asChild>
              <Link
                className="max-w-max mx-auto !text-body text-brandWhite px-6 "
                href={CardsVoila?.link1 ?? "#"}
                aria-label={CardsVoila?.linktitle1}
                target={CardsVoila?.target1 || "_self"}
              >
                {CardsVoila?.linktitle1}
              </Link>
            </Button>
          )}
        </Box>
      </SiteContainer>
    </Box>
  );
};

export default VoliaSobeysCard;
