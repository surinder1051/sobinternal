"use client";
import React, { useCallback, useEffect, useState } from "react";
import Link from "@/components/Link";
import { Row } from "@dxp-feed/ui/Row";
import { Box } from "@dxp-feed/ui/Box";
import { Columns } from "@dxp-feed/ui/Columns";
import { Text } from "@dxp-feed/ui/Text";
import axios from "axios";
import { addDataLayer } from "@/helpers/dataLayer";
import { Button } from "@dxp-feed/ui/Button";
import { Tab, TabPanel, Tabs } from "@dxp-feed/ui";
import DisplayFlyer from "./FlyerPdf";
import AdSlot from "@/helpers/gpt";
import { adsScript } from "@/utils/adsTempConstant";
import {
  useAppDispatch,
  useAppSelector,
} from "@/utils/hooks/reactUseCustomHooks";
import useGoogleAdsReload from "@/utils/hooks/useGoogleAdsReload";
import FlyerGrid from "./FlyerGrid";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { setCurrentPage } from "@/utils/redux/ads";
import { FLYER_ROUTES, FLYER_VIEWS, INVALID_STORE_CODE } from "@/utils/constant";
import AlgoliaSearchProvider from "@/templates/algolia/SearchProvider";
import { algoliaConfig } from "@/services/algolia/config";

export default function FlyerTab({ isGrid, setIsGrid, storeCode, aemData, headingParam }: any & { headingParam?: any }) {
  const path = useAppSelector((state) => state?.adsSclice?.page ?? "");
  const router = useRouter();
  const searchParams = useSearchParams();
  const pathName = usePathname();
  const dispatch = useAppDispatch();
  const isListView = searchParams.get(FLYER_VIEWS.VIEW) === FLYER_VIEWS.LIST;
  const [currentIndex, setCurrentIndex] = useState(isListView ? 1 : 0);
  const [data, setData] = useState([] as any);
  const pdf_url = process.env.NEXT_PUBLIC_FLIP_FLYER_PDF_URL;

  useEffect(() => {
    if (isListView) {
      setCurrentIndex(1);
      setIsGrid(false);
    }
  }, []);

  useEffect(() => {
    dispatch(setCurrentPage(isGrid ? "/flyer" : "/flyer/product"));
  }, [isGrid]);

  useEffect(() => {
    const fetchData = async () => {
      let res;
      try {
        res = await axios.get(`${pdf_url}${storeCode}`);
        if (res?.data?.length == 0) {
          res = await axios.get(`${pdf_url}${process.env.NEXT_PUBLIC_STORE_ID}`);
        }
        setData(res.data[0]);
      } catch (error: any) {
        if (error?.response?.data?.code == INVALID_STORE_CODE) {
          res = await axios.get(`${pdf_url}${process.env.NEXT_PUBLIC_STORE_ID}`);
          setData(res.data[0]);
        }
        console.error("Error while fetching categories data:", error);
      }
    };
    fetchData();
  }, [storeCode]);

  useGoogleAdsReload(
    [
      adsScript?.[path]?.leaderboardTop_A?.id,
      adsScript?.[path]?.rectangleMiddle_A?.id,
      adsScript?.[path]?.leaderboardBottom_A?.id,
      adsScript?.[path]?.leaderboardTop_B?.id,
      adsScript?.[path]?.leaderboardBottom_B?.id,
    ],
    [isGrid]
  );

  const handleTabClick = useCallback(
    (index: number) => {
      const isGrid = index === 0;
      setCurrentIndex(index);
      setIsGrid(isGrid);
      const url = new URL(window.location.href);
      const params = new URLSearchParams(url.search);
      // dispatch(setCurrentPage(isGrid ? "/flyer" : "/flyer/product"));
      if (isGrid) {
        params.delete(FLYER_VIEWS.VIEW);
      } else {
        if (params.get(FLYER_VIEWS.VIEW) !== FLYER_VIEWS.LIST) {
          params.set(FLYER_VIEWS.VIEW, FLYER_VIEWS.LIST);
        }
      }
      url.search = params.toString();
      window.history.pushState({}, "", url.toString());
    },
    [searchParams, pathName]
  );

  const handleDownload = useCallback(async (url: string) => {
    try {
      const link = document.createElement("a");
      link.href = url;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (error) {
      console.error("Error downloading pdf:", error);
    }
  }, []);

  return (
    <Box
      as="div"
      className="tab-list-outer pb-8"
      aria-label="Flyer Tabs"
    >
      <Row>
        <Columns className="col-12">
          <Tabs defaultActiveTab={currentIndex}>
            <Box
              as="div"
              className="tab-list block 3xs:flex items-center justify-between w-full pb-3 md:pb-8 pt-3 md:pt-6"
            >
              <Box
                as="div"
                className="tab-list-flyer flex items-center justify-start w-full 2xs:w-[65%] md:w-full"
                id="flyer_list_view"
              >
                <Text
                  as="p"
                  className="text-sm 3xs:text-body whitespace-nowrap"
                >
                  {aemData?.[":items"]?.["root"]?.[":items"]?.["container"]?.[":items"]?.["container"]?.[":items"]?.["flyerdisplay"]?.["heading"] || ""}
                </Text>
                <Box as="div" role="tablist" className="flex">
                  <Tab
                    onClick={() => handleTabClick(0)}
                    index={0}
                    label=""
                    aria-label="Flyer Grid View"
                    className="icon-flyer  !pr-1 ml-2 xs:ml-4 !pl-0  !w-[35px] !h-[35px] xs:!w-[48px] xs:!h-[48px] rounded-[50%] flex items-center justify-center p-0 mr-2 text-brandSecondary cursor-pointer border-grey500 border text-sm xs:!text-[15px] [&:before]:h-auto"
                  />

                  <Tab
                    onClick={() => handleTabClick(1)}
                    index={1}
                    label=""
                    aria-label="Flyer List View"
                    className="icon-grid !w-[35px] !h-[35px] xs:!w-[48px] xs:!h-[48px] rounded-[50%] flex items-center justify-center p-0 mr-[10px] text-brandSecondary cursor-pointer border-grey500 border text-sm xs:!text-[15px] [&:before]:h-auto"
                  />
                </Box>
              </Box>
              <Box
                as="div"
                className="print-biutton flex items-center justify-start 3xs:justify-end  w-full 2xs:w-[35%]  md:w-full mt-3 3xs:mt-0"
              >
                {" "}
                <Button variant="primary" aria-label="Print This Flyer" asChild id="print_flyer">
                  <Link
                    className="font-normal border-[1px] !text-sm 2xs:!text-body px-[10px] md:px-[24px]"
                    onClick={async (e) => {
                      e.preventDefault();
                      e.stopPropagation();

                      addDataLayer({
                        event: "cta_click",
                        click_text: "print_flyer",
                        click_url: data?.pdf_url,
                        page_title: "flyer",
                      });

                      await handleDownload(data?.pdf_url);
                    }}
                    aria-label="Print This Flyer"
                    href="#"
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        e.currentTarget.click();
                      }
                    }}
                  >
                    <Text as="span" className="fl-button-text">
                      Print This Flyer
                    </Text>
                  </Link>
                </Button>
              </Box>
            </Box>
            {currentIndex === 0 ? (
              <TabPanel index={0}>
                <DisplayFlyer storeCode={storeCode} />
              </TabPanel>
            ) : (
              <TabPanel index={1}>
                <Box as="div">
                  <Row>
                    <Columns className="col-12 col-sm-12 col-lg-3 col-xl-2"></Columns>
                    <Columns className="col-12 col-sm-12 col-lg-9 col-xl-10 text-center">
                      <Box
                        as="div"
                        className="mb-8 text-center flex justify-center items-center flex-col gap-4"
                      >
                        <AdSlot
                          id={adsScript?.[path]?.leaderboardTop_A?.id}
                          className="mx-auto"
                        />

                        <AdSlot
                          id={adsScript?.[path]?.leaderboardTop_B?.id}
                          className="mx-auto hidden 2lg:flex"
                        />
                      </Box>
                    </Columns>
                  </Row>
                </Box>
                <Box
                  as="div"
                  className="gridouter [&>div>div]:p-0 [&>div>div]:mt-0 [&>div>div>nav]:p-0"
                >
                  <AlgoliaSearchProvider
                    indexName={algoliaConfig.indexNames.products}
                  >
                    <FlyerGrid headingParam={headingParam} />
                  </AlgoliaSearchProvider>
                </Box>
              </TabPanel>
            )}
          </Tabs>
        </Columns>
      </Row>
    </Box>
  );
}
