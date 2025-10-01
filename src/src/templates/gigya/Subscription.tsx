"use client";
import { useEffect, useState, useMemo } from "react";
import { ScreenSetComponent, useGigya } from "@dxp-feed/gigya";
import { GigyaScreenSet } from "@/utils/constant";
import { SiteContainer } from "@/components/Container";
import { Columns } from "@dxp-feed/ui/Columns";
import { Row } from "@dxp-feed/ui/Row";
import { Box } from "@dxp-feed/ui/Box";
import { Text } from "@dxp-feed/ui/Text";
import BreadcrumbWrapper from "@/components/Breadcrumb";
import ImageWrapper from "@/components/ImageWrapper";
import { getFromLocalStorage } from "@/helpers/storageHelper";
import { useAppSelector, useRef } from "@/utils/hooks/reactUseCustomHooks";
import { useRouter } from "next/navigation";
import { fetchAemContent } from "@/services/aem";
import { AEM_DATA_PATH } from "@/utils/constant";
import parse from "html-react-parser";
import Loader from "@/components/Loader";
import { addDataLayer } from "@/helpers/dataLayer";

export default function Wrapper() {
  const triggered = useRef<boolean>(false);
  const breadcrumb = [
    { text: "Home", href: "/" },
    { text: "Subscription", href: null },
  ];

  const userSession = useAppSelector((state) => state.gigyaslice);

  const { gigya, isLoaded } = useGigya();
  const [ableToLoad, setAbleToLoad] = useState(false);
  const region = getFromLocalStorage("storeRegion");
  const router = useRouter();
  const [AemData, setAemData] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const getLayoutData = async () => {
    try {
      const res = await fetchAemContent(
        AEM_DATA_PATH.SUBSCRIPTION_DETAILS,
        "subscriptionPageContent"
      );
      setAemData(res?.data?.subscriptionPageContentList?.items?.[0] || null);
    } catch (error) {
      console.error("Error fetching AEM content:", error);
    } finally {
      setIsLoading(false);
    }
  };
  useEffect(() => {
    window.scrollTo(0, 0);
    if (!AemData) {
      getLayoutData();
    }
  }, []);
  useEffect(() => {
    if (typeof window !== "undefined") {
      window.addEventListener("paste", (event: any) => {
        const gigyaTextBox: any = document.getElementById("gigya-textbox-code");
        if (gigyaTextBox) {
          gigyaTextBox.value = event.clipboardData.getData("text");
          gigyaTextBox.blur();
        }
      });
    }
    if (isLoaded && gigya) {
      if (userSession?.loggedIn && !userSession?.isLoading) {
        router.push("/preferences-centre");
      } else {
        setAbleToLoad(true);
        gigya.accounts.getAccountInfo({
          callback: function () {
            gigya.accounts.addEventHandlers({
              onLogin: function (response: any) {
               if (!triggered.current) {
                 addDataLayer({
                  event: 'sign_up',
                  click_text: region,
                  click_url: 'step_1',
                  page_title: 'Subscription'
                })
                 addDataLayer({
                  event: 'sign_up',
                  click_text: 'Sobeys',
                  click_url: 'step_2',
                  page_title: 'Subscription'
                })
                 addDataLayer({
                  event: 'sign_up',
                  click_text: 'manual',
                  click_url: 'step_3',
                  page_title: 'Subscription'
                })

                const sceneInfo = response?.data?.scene || null;
                if(sceneInfo?.cardNumber?.length) {
                  addDataLayer({
                    event: "card_activation",
                    click_text: "card_activation",
                    click_url: "success",
                    page_title:
                      typeof window != "undefined" ? document?.title : "",
                  });
                  addDataLayer({
                    event: "scene_registration",
                    click_text: "Add Card",
                    click_url: "step_1",
                    page_title:
                      typeof window != "undefined" ? document?.title : "",
                  });
                }

                triggered.current = true;
               }
                window.location.href = "/";
              },
              onLogout: function () {},
            });
          },
        });
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isLoaded, gigya, userSession]);

  const screenSetMemoized = useMemo(
    () => (
      <ScreenSetComponent
        componentId={"gsubscribe"}
        screenset={GigyaScreenSet.subscription.screenset}
        page={GigyaScreenSet.subscription.page}
        context={{
          region: region || (process.env.NEXT_PUBLIC_DEFAULT_REGION as string),
          brand: process.env.NEXT_PUBLIC_DEFAULT_BRAND as string,
          lang: process.env.NEXT_PUBLIC_DEFAULT_LOCALE as string,
          homeBanner: process.env.NEXT_PUBLIC_DEFAULT_HOME_BANNER as string,
          locale: process.env.NEXT_PUBLIC_DEFAULT_LOCALE as string,
        }}
      />
    ),
    [region]
  );

  return ableToLoad ? (
    <>
      <SiteContainer>
        <Row>
          <Columns className="col-12">
            <BreadcrumbWrapper breadcrumbList={breadcrumb} />
          </Columns>
        </Row>
      </SiteContainer>
      {isLoading ? (
        <Loader />
      ) : (
        <>
          {AemData?.subscriptionBannerImage?._publishUrl && (
            <Box as="section" className="mx-auto max-w-max">
              <ImageWrapper
                src={AemData?.subscriptionBannerImage?._publishUrl}
                alt="Subscription Banner"
                height={262}
                width={1920}
              />
            </Box>
          )}
          <SiteContainer className="md:pb-12 pb-6 pt-6">
            <Row className="justify-center">
              <Columns className="col-7 lgs:w-7/12 w-full lite-registration lgs:mb-0 mb-6">
                {screenSetMemoized}
              </Columns>
              {(AemData?.yourWeeklyFlyerDescription?.html ||
                AemData?.saveCouponDescription?.html ||
                AemData?.customerExperiencesDescription?.html) && (
                <Columns className="col-5 lgs:w-5/12 w-full">
                  <Box
                    as="div"
                    className="rounded-lg p-6 shadow-[0_0px_4px_0px_rgba(0,0,0,0.25)]"
                  >
                    <h2 className="font-sans text-2xl font-extrabold">
                      {AemData?.whySubscribeHeading}
                    </h2>
                    <Text as="ul">
                      {AemData?.yourWeeklyFlyerDescription?.html && (
                        <Text
                          as="li"
                          className="py-6 last:pb-0 border-b-[1px] border-grey300 border-solid last:border-b-0"
                        >
                          <h3 className="font-sans text-xl font-extrabold mb-4">
                            {AemData?.yourWeeklyFlyerTitle}
                          </h3>
                          <Box
                            as="div"
                            className="flex justify-start gap-2 md:items-center items-start"
                          >
                            <Box
                              as="div"
                              className="flex-grow flex-shrink-0 w-10"
                            >
                              {/* <Text className="icon-docs text-4xl w-10 h-10 flex"></Text> */}
                              <ImageWrapper
                                src={AemData?.yourWeeklyFlyerIcon?._publishUrl}
                                alt="Weekly Flyer Icon"
                                height={262}
                                width={1920}
                              />
                            </Box>
                            <Box as="div" className="w-[calc(100%-40px)]">
                              <Text as="p" className="text-body">
                                {parse(
                                  AemData?.yourWeeklyFlyerDescription?.html ||
                                    ""
                                )}
                              </Text>
                            </Box>
                          </Box>
                        </Text>
                      )}
                      {AemData?.saveCouponDescription?.html && (
                        <Text
                          as="li"
                          className="py-6 last:pb-0 border-b-[1px] border-grey300 border-solid last:border-b-0"
                        >
                          <h3 className="font-sans text-xl font-extrabold mb-4">
                            {AemData?.saveCouponTitle}
                          </h3>
                          <Box
                            as="div"
                            className="flex justify-start gap-2 lgs:items-start sm:items-center items-start"
                          >
                            <Box
                              as="div"
                              className="flex-grow flex-shrink-0 w-10 h-10 "
                            >
                              {/* <Text className="icon-money text-[28px] w-10 h-10 flex items-center"></Text> */}
                              <ImageWrapper
                                src={AemData?.saveCouponIcon?._publishUrl}
                                alt="save Coupon Icon"
                                height={262}
                                width={1920}
                              />
                            </Box>
                            <Box as="div" className="w-[calc(100%-40px)]">
                              <Text as="p" className="text-body">
                                {parse(
                                  AemData?.saveCouponDescription?.html || ""
                                )}
                              </Text>
                            </Box>
                          </Box>
                        </Text>
                      )}
                      {AemData?.customerExperiencesDescription?.html && (
                        <Text
                          as="li"
                          className="py-6 last:pb-0 border-b-[1px] border-grey300 border-solid last:border-b-0"
                        >
                          <h3 className="font-sans text-xl font-extrabold mb-4">
                            {AemData?.customerExperiencesTitle}
                          </h3>
                          <Box
                            as="div"
                            className="flex justify-start gap-2 lgs:items-start sm:items-center items-start"
                          >
                            <Box
                              as="div"
                              className="flex-grow flex-shrink-0  w-10 h-10"
                            >
                              {/* <Text className="icon-rating-star text-[32px] w-10 h-10 flex justify-center items-center"></Text>
                               */}
                              <ImageWrapper
                                src={
                                  AemData?.customerExperiencesIcon?._publishUrl
                                }
                                alt="customer Experiences Icon"
                                height={262}
                                width={1920}
                              />
                            </Box>

                            <Box as="div" className="w-[calc(100%-40px)]">
                              <Text as="p" className="text-body">
                                {parse(
                                  AemData?.customerExperiencesDescription
                                    .html || ""
                                )}
                              </Text>
                            </Box>
                          </Box>
                        </Text>
                      )}
                    </Text>
                  </Box>
                </Columns>
              )}
            </Row>
          </SiteContainer>
        </>
      )}
    </>
  ) : (
    <></>
  );
}
