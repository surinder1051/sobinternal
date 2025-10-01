"use client";
import { useEffect, useState } from "react";
import { ScreenSetComponent, useGigya, useGigyaAccount } from "@dxp-feed/gigya";
import { GigyaScreenSet } from "@/utils/constant";
import { Box } from "@dxp-feed/ui/Box";
import { Row } from "@dxp-feed/ui/Row";
import { Columns } from "@dxp-feed/ui/Columns";
import { Text } from "@dxp-feed/ui/Text";
import {
  Accordion,
  AccordionItem,
  AccordionHeader,
  AccordionPanel,
} from "@/components/Accordion";
import { SiteContainer } from "@/components/Container";
import BreadcrumbWrapper from "@/components/Breadcrumb";
import Loader from "@/components/Loader/index";
import { useLogin, SpoonguruHook } from "@/helpers/useCommonFunctions";
import { getFromLocalStorage } from "@/helpers/storageHelper";
import { useAppSelector } from "@/utils/hooks/reactUseCustomHooks";

export default function Wrapper() {
  const breadcrumb = [
    { text: "Home", href: "/" },
    { text: "Account", href: "/my-profile" },
    { text: "Sobeys Preference Centre", href: null },
  ];

  const { gigya, isLoaded } = useGigya();
  const [ableToLoad, setAbleToLoad] = useState(false);
  const { loadLogin } = useLogin();
  const { loggedIn } = useAppSelector((state) => state.gigyaslice);

  const { setPreferencesOnspoonguru } = SpoonguruHook();
  const region = getFromLocalStorage("storeRegion");

  useEffect(() => {
    // Make the functions available on the window object
    if (typeof window !== "undefined") {
      // Make the spoonguru function available on the window object
      (window as any).setPreferencesToSpoonguru = setPreferencesOnspoonguru;
    }

    if (isLoaded && gigya) {
      if (loggedIn === false) {
        loadLogin("login");
      } else if (loggedIn === true) {
        setAbleToLoad(true);
      }
    }
  }, [gigya, isLoaded, setPreferencesOnspoonguru]);

  const preferences = GigyaScreenSet?.preferencesCentre?.screen;

  return ableToLoad ? (
    <>
      <SiteContainer>
        <Row>
          <Columns className="col-12">
            <BreadcrumbWrapper breadcrumbList={breadcrumb} />
            <h2 className="text-green font-sans 3xs:text-4xl text-[26px] font-normal border-b-[5px] border-b-brandSecondary pb-4 mb-2 !px-0">
              Sobeys Preference Centre
            </h2>
          </Columns>
        </Row>
      </SiteContainer>
      <SiteContainer>
        <Box as="div" className="common-gigya preference-center pb-12">
        <Accordion defaultActiveKey={["item-0"]}>
        {preferences.map((item, index) => (
          <AccordionItem
            id={`item-${index}`}
            key={item?.title}
            className="border-b-2 [&_span]:items-center [&_span]:gap-5   last:border-b-2 [&_.preferencesIcons:before]:text-brandBlack [&_.icon-email:before]:text-[20px] [&_.icon-email]:mr-1 [&_.icon-lifestyle:before]:text-[18px] [&_.icon-lifestyle]:mr-[6px] [&_.icon-house:before]:text-[20px] [&_.icon-house]:mr-1 [&_span.icon-up-arrow]:!w-3 [&_span.icon-up-arrow:before]:!text-sm [&_span.icon-down-arrow:before]:!text-sm [&_span.icon-down-arrow]:!w-3 [&_span.icon-up-arrow]:relative [&_span.icon-up-arrow]:right-3 [&_span.icon-down-arrow]:relative [&_span.icon-down-arrow]:right-3 [&_button]:!py-6 [&_span]:flex"
          >
            <AccordionHeader
              id={`item-${index}`}
              className="!px-0 text-body !text-brandBlack py-4"
            >
              <Text
                as="span"
                className={`${item?.icon} text-2xl preferencesIcons`}
              />
              {item?.title}
            </AccordionHeader>
            <AccordionPanel
              id={`item-${index}`}
              className="[&>div]:p-0 [&>div]:pb-6 [&_h2]:!text-brandBlack [&_h2]:!text-body preferencesGigyaWrapper"
            >
              <ScreenSetComponent
                componentId={`${item?.title}-container`}
                screenset={GigyaScreenSet.preferencesCentre.screenset}
                page={item?.page}
                context={{
                  region:
                    region ||
                    (process.env.NEXT_PUBLIC_DEFAULT_REGION as string),
                  brand: process.env.NEXT_PUBLIC_DEFAULT_BRAND as string,
                  lang: process.env.NEXT_PUBLIC_DEFAULT_LOCALE as string,
                  homeBanner: process.env
                    .NEXT_PUBLIC_DEFAULT_BANNER as string,
                  locale: process.env.NEXT_PUBLIC_DEFAULT_LOCALE as string,
                }}
              />
            </AccordionPanel>
          </AccordionItem>
        ))}
      </Accordion>
        </Box>
      </SiteContainer>
    </>
  ) : (
    <></>
  );
}
