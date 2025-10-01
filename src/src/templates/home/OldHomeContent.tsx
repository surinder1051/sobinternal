import "@/styles/home.css";
import { Box } from "@dxp-feed/ui/Box";
import OffersCarousal from "@/templates/home/_components/Content/OffersCarousal";
import Recipe from "@/templates/home/_components/Content/RecipeCarousal";
import MoreItems from "@/templates/home/_components/Content/MoreItemsCTA";
import FreshBread from "@/templates/home/_components/Content/FreshBread";
import { Columns } from "@dxp-feed/ui/Columns";
import EmblaShopSlider from "@/templates/slider/emblaShopSlider";
import EmblaCategorySlider from "@/templates/slider/emblaCategorySlider";
import { SiteContainer } from "@/components/Container";
import AdSlot from "@/helpers/gpt";
import { adsScript } from "@/utils/adsTempConstant";
import {
  useAppDispatch,
  useAppSelector,
  useEffect,
  useState,
} from "@/utils/hooks/reactUseCustomHooks";
import SectionTitle from "./_components/Content/SectionTitle";
import Loader from "@/components/Loader";
import { useGigya } from "@dxp-feed/gigya";
import { fetchContainerData } from "@/services/aem";
import { useStoreDetails } from "@/utils/hooks/useStoreDetails";
import { Row } from "@dxp-feed/ui";
import ImageWrapper from "@/components/ImageWrapper";
import Link from "@/components/Link";
import { addOffersToList } from "@/services/mulesoft";
import { resetOffersFromStorage } from "@/utils/redux/favOffers";
import { dataLayerVoilaButton } from "@/helpers/dataLayer";
import { useGigyaAccountInfo } from "@/helpers/gigyaCentralSsoHook";
import EmblaFlyerOfferSlider from "../slider/emblaFlyerOffersSlider";
import EmblaMassOfferSlider from "../slider/emblaMassOffersSlider";
import EmblaTrendingProductSlider from "../slider/emblaTrendingProductSlider";
import EmblaSpecificDealsSlider from "../slider/emblaSpecificDealsSlider";
import { algolia } from "@/services/algolia";
import { ALGOLIA_INDEXES } from "@/services/algolia/config";
import { getUnixTime } from "date-fns";
import { promotionMapping } from "@/utils/promotions";
import { getAlcoholStoreFilter } from "@/helpers/productsFilterHelper";
import HeroSlider from "../slider/heroSlider";
import { OffersCarousalSkeleton } from "@/components/EmblaSlider";
import LatestCatchUpTiles from "./_components/Content/LatestCatchupTilesDynamic/LatestCatchupTiles";
import { getPromotionsAlgoliaFilter } from "@/helpers/useCommonFunctions";
import { ALGOLIA_ANALYTICS_TAGS } from "@/utils/constant";
import { useTrendingItems } from "@/utils/hooks/useTrendingItems";

export default function HomeContent() {
  const path = useAppSelector((state) => state?.adsSclice?.page ?? "");
  const { loggedIn: userLoggedIn, isLoading: isGigyaLoading } = useAppSelector(
    (state) => state.gigyaslice
  );
  const [homeContentData, setHomeContentData] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const { storeRegion } = useStoreDetails();
  const { gigya, isLoaded } = useGigya();
  const dispatch = useAppDispatch();
  const gigyaToken = useGigyaAccountInfo();
  const [voilaCardDetail, setVoilaCardDetail] = useState<any>(null);

  const addtoList = async () => {
    const token = await gigyaToken();
    const offers = sessionStorage.getItem("offers") || "[]";
    const allOffers: any[] = JSON.parse(offers);
    console.log("allOffers", allOffers);
    const bbData = allOffers.map((item: any) => ({
      offer_id: item.offerId,
      banner: item.bannerInd,
      offer_type: item.offerType,
      offer_description: JSON.stringify(item),
    }));
    if (bbData.length != 0) {
      await addOffersToList(bbData, token?.idToken);
    }
    if (typeof window != "undefined") {
      sessionStorage.removeItem("offers");
      dispatch(resetOffersFromStorage([]));
    }
  };

  useEffect(() => {
    fetchContainerData()
      .then((data) => {
        setHomeContentData(data);
        setVoilaCardDetail(
          data?.containerData?.columncontrol_898695505?.[":items"]?.[
            "column-2"
          ]?.[":items"]?.image
        );
        setIsLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching container data:", error);
        setIsLoading(false);
      });
  }, []);

  useEffect(() => {
    if (userLoggedIn !== null && gigya && isLoaded) {
      setIsLoading(false);
      addtoList();
    }
  }, [userLoggedIn, isLoaded, gigya]);

  const carouselData =
    homeContentData?.containerData?.carousel?.carouselList?.filter(
      (item: any) =>
        item.targetArea.some((area: any) =>
          area.toLowerCase().includes(storeRegion?.toLowerCase())
        )
    );

  const { data: popularItems } = useTrendingItems(
    !!homeContentData?.containerData?.sectionheadinglink_1236224592
  );
  const { storeID } = useStoreDetails();
  const [showSpecificDeals, setShowSpecificDeals] = useState<boolean>(true);
  const [showTrendingProducts, setShowTrendingProducts] =
    useState<boolean>(true);
  const [showFlyerOffers, setShowFlyerOffers] = useState<boolean>(true);
  const [showMassOffers, setShowMassOffers] = useState<boolean>(true);

  const [currentDate, setCurrentDate] = useState<Date | number | null>(
    getUnixTime(new Date())
  );

  const fetchPromotionsData = async (item: any) => {
    try {
      const data = await promotionMapping([item]);
      return data ?? [];
    } catch (error) {
      console.error(error, "Error fetching promotions data");
    }
  };

  const fetchPromotionsForProducts = async (productsData: any[]) => {
    const productsWithPromos = await Promise.all(
      productsData.map(async (product: any) => {
        try {
          const data = await fetchPromotionsData(product);
          return { product, hasPromotions: data?.length > 0 };
        } catch (error) {
          console.error(error);
          return { product, hasPromotions: false };
        }
      })
    );

    return productsWithPromos.filter((p) => p.hasPromotions);
  };

  const [homeProductData, setHomeProductData] = useState<any>({});

  type AlgoliaMultiIndexResponse = {
    results: Array<{
      hits: any[]; // Replace `any` with your product type if available
      [key: string]: any;
    }>;
  };

  const fetchMultiQueryData = async () => {
    try {
      setIsLoading(true);
      const aemBbqIds =
        homeContentData?.containerData?.columncontrol_898695505?.[":items"]?.[
          "column-1"
        ]?.[":items"]?.featuredproducts?.productIds;
      const bbqItemsQuery = aemBbqIds?.some?.((i: string) => i.includes("_"))
        ? aemBbqIds
            ?.filter?.((i: string) => i.includes("_"))
            ?.map?.((i: string) => `objectID:${i}_${storeID}`)
        : aemBbqIds.map((id: string) => `articleNumber:${id}`);
      const summerBbqItems = bbqItemsQuery?.join(" OR ");

      const bbqFilters = `(${summerBbqItems}) AND ${getAlcoholStoreFilter(storeID, storeRegion)}`;

      const aemFreshItems =
        homeContentData?.containerData?.columncontrol?.[":items"]?.[
          "column-2"
        ]?.[":items"]?.featuredproducts?.productIds;

      const freshBreadItemIds = aemFreshItems?.some?.((i: string) =>
        i.includes("_")
      )
        ? aemFreshItems
            ?.filter?.((i: string) => i.includes("_"))
            ?.map?.((i: string) => `objectID:${i}_${storeID}`)
        : aemFreshItems.map((id: string) => `articleNumber:${id}`);

      const freshBreadItems = freshBreadItemIds;

      const breadItems = freshBreadItems.join(" OR ");
      const freshBreadFilters = `(${breadItems}) AND ${getAlcoholStoreFilter(storeID, storeRegion)}`;

      const specificDealsfilters = `${getAlcoholStoreFilter(storeID, storeRegion)} AND ${getPromotionsAlgoliaFilter()} AND brand:"PIM Brandtest24453"`;

      const flyerOffersDatafilters = `${getAlcoholStoreFilter(storeID, storeRegion)} AND ${getPromotionsAlgoliaFilter(true)}`;

      const massOffersDatafilters = `${getAlcoholStoreFilter(storeID, storeRegion)} AND ${getPromotionsAlgoliaFilter()}`;

      const algoliaData = (await algolia.multiIndexSearch([
        {
          indexName: ALGOLIA_INDEXES.PRODUCTS.PRIMARY_INDEX,
          filters: bbqFilters,
          analyticsTags: ALGOLIA_ANALYTICS_TAGS,
        },
        {
          indexName: ALGOLIA_INDEXES.PRODUCTS.PRIMARY_INDEX,
          filters: freshBreadFilters,
          analyticsTags: ALGOLIA_ANALYTICS_TAGS,
        },
        {
          indexName: ALGOLIA_INDEXES.PRODUCTS.PRIMARY_INDEX,
          filters: specificDealsfilters,
          analyticsTags: ALGOLIA_ANALYTICS_TAGS,
        },
        {
          indexName: ALGOLIA_INDEXES.PRODUCTS.PRIMARY_INDEX,
          filters: flyerOffersDatafilters,
          analyticsTags: ALGOLIA_ANALYTICS_TAGS,
        },
        {
          indexName: ALGOLIA_INDEXES.PRODUCTS.PRIMARY_INDEX,
          filters: massOffersDatafilters,
          analyticsTags: ALGOLIA_ANALYTICS_TAGS,
        },
      ])) as AlgoliaMultiIndexResponse;

      setHomeProductData(algoliaData);

      if (algoliaData?.results?.[2]?.hits?.length === 0) {
        setShowSpecificDeals(false);
      } else {
        setShowSpecificDeals(true);
      }

      if (algoliaData?.results?.[3]?.hits?.length === 0) {
        setShowFlyerOffers(false);
      } else {
        setShowFlyerOffers(true);
      }

      if (algoliaData?.results?.[4]?.hits?.length === 0) {
        setShowMassOffers(false);
      } else {
        const arr = await fetchPromotionsForProducts(
          algoliaData?.results?.[4]?.hits
        );
        if (arr.length === 0) setShowMassOffers(false);
        else setShowMassOffers(true);
      }
    } catch (error) {
      console.log("Error fetching multi-query", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (!popularItems || popularItems?.products?.nbHits === 0) {
      setShowTrendingProducts(false);
    } else {
      setShowTrendingProducts(true);
    }
  }, [popularItems, storeID]);

  useEffect(() => {
    if (homeContentData && storeID) {
      console.log("number of calls", homeContentData, storeID);
      fetchMultiQueryData();
    }
  }, [homeContentData, storeID]);

  return (
    <>
      {isLoading || isGigyaLoading || !homeContentData ? (
        <div className="flex w-full min-h-[300px] h-full overflow-hidden items-center justify-center">
          <span className="loader">
            <Loader />
          </span>
        </div>
      ) : (
        <Box
          as="div"
          className="relative w-full max-w-[1920px] mx-auto bg-brandWhite"
        >
          <Box as="div" id="start-of-content" className="p-0 m-0"></Box>
          {/* <HeroSlider carouselData={carouselData} /> */}
          <Box as="div" className="topslide">
            <Columns className="col-12 px-0">
              {/* <EmblaMainSlider carouselData={carouselData || []} /> */}

              {/* <AdSlot id={adsScriptLayout?.HomePage_CustomAd?.id} /> */}
            </Columns>

            <SectionTitle
              as="h1"
              title={
                homeContentData?.containerData?.sectionheadinglink?.heading
              }
              ctaText={
                homeContentData?.containerData?.sectionheadinglink?.ctatext
              }
              ctaLink={
                homeContentData?.containerData?.sectionheadinglink?.ctalink
              }
              ctatarget={
                homeContentData?.containerData?.sectionheadinglink?.ctatarget
              }
              ctalabel={
                homeContentData?.containerData?.sectionheadinglink?.ctaAriaLabel
              }
            />
            <SiteContainer className=" !pl-6 !pr-0 2md:!pl-12 lg:!px-12 overflow-hidden ">
              <Box as="div" className="mb-[0]">
                <Row>
                  <Columns className="col-12 col-sm-12 col-lg-9 col-xl-10">
                    {homeProductData?.results?.[0]?.hits ? (
                      <EmblaShopSlider
                        base={1.2}
                        xsm={2.2}
                        sm={2.2}
                        md={3.4}
                        lg={3}
                        xl={3}
                        xml={4}
                        xxl={5}
                        displayedFrom={"homeContentPage"}
                        homeProductData={homeProductData?.results?.[0]?.hits}
                        sectionTitle={
                          homeContentData?.containerData?.sectionheadinglink
                            ?.heading
                        }
                      />
                    ) : (
                      <OffersCarousalSkeleton />
                    )}
                  </Columns>
                  <Columns className="col-12 col-sm-12 col-lg-3 col-xl-2 voila">
                    <Box className="mr-6 lg:mr-0 h-full">
                      <Link
                        href={
                          voilaCardDetail?.link ??
                          process.env.NEXT_PUBLIC_VOILA_URL
                        }
                        target="_blank"
                        className="w-full h-full m-0 p-0 rounded-[12px] overflow-hidden  mt-4 lg:mt-0 px-2 lg:px-0"
                        onClick={() => {
                          dataLayerVoilaButton({
                            event: "voila_button",
                            click_text: "Voila",
                            click_url:
                              voilaCardDetail?.link ??
                              process.env.NEXT_PUBLIC_VOILA_URL,
                            page_title: document.title,
                          });
                        }}
                      >
                        <ImageWrapper
                          src={
                            voilaCardDetail?.src
                              ? `${process.env.NEXT_PUBLIC_AEM_PATH_URL}/${voilaCardDetail?.src}}`
                              : "/home/delivery_voila.avif"
                          }
                          width={300}
                          height={400}
                          className={`${homeProductData?.results?.[0]?.hits?.length > 5 ? "h-[calc(100%-68px)]" : "h-full"} voilaImage w-full md:w-[80%] lg:w-[90%] 2lg:w-full lg:max-w-full lg:max-h-[355px] 2lg:max-h-[354px] 3xl:max-h-[375px] 5xl:max-h-[355px] lg:mt-[0px] lg:object-cover rounded-[38px] lg:rounded-[12px] lg:min-h-[315px] m-auto`}
                          alt="voila card"
                        />
                      </Link>
                    </Box>
                  </Columns>
                </Row>
              </Box>
            </SiteContainer>
            <SiteContainer>
              <Box
                as="div"
                className="flex flex-col items-center justify-center mt-[24px] md:mt-0 py-0"
              >
                <Box
                  as="div"
                  className="flex flex-col items-center justify-center xl:items-center xl:justify-center md:pt-6 lg:pt-12 w-full"
                >
                  <Box as="div" className="w-full [&_div>div>iframe]:w-full">
                    <AdSlot
                      id={adsScript?.[path]?.leaderboard_A?.id}
                      className="w-full"
                    />
                  </Box>
                  <Box as="div" className="mt-0">
                    <AdSlot id={adsScript?.[path]?.leaderboard_B?.id} />
                  </Box>
                </Box>
              </Box>
            </SiteContainer>
            <SectionTitle
              as="h2"
              title={
                homeContentData?.containerData?.sectionheadinglink_44843410
                  ?.heading
              }
              ctaText={
                homeContentData?.containerData?.sectionheadinglink_44843410
                  ?.ctatext
              }
              ctaLink={
                homeContentData?.containerData?.sectionheadinglink_44843410
                  ?.ctalink
              }
              ctatarget={
                homeContentData?.containerData?.sectionheadinglink_44843410
                  ?.ctatarget
              }
              ctalabel={
                homeContentData?.containerData?.sectionheadinglink_44843410
                  ?.ctaAriaLabel
              }
            />
            <SiteContainer className=" !pl-6 !pr-0 2md:!pl-12 lg:!px-12 HomeSliderRight">
              <Box as="div" className="mb-[48px] offer-carousal">
                <OffersCarousal />
              </Box>
            </SiteContainer>
            <Box
              as="div"
              id="Categories"
              className="bg-grey100 pb-[18px] md:pb-[24px] pt-[10px] lg:pb-[48px]"
            >
              <SectionTitle
                title={homeContentData?.containerData?.productcategories?.title}
                ctaText={
                  homeContentData?.containerData?.productcategories
                    ?.viewalltitle
                }
                ctaLink={
                  homeContentData?.containerData?.productcategories?.viewalllink
                }
                ctatarget={
                  homeContentData?.containerData?.productcategories
                    ?.viewalltarget ?? ""
                }
                ctalabel={
                  homeContentData?.containerData?.productcategories
                    ?.ctaAriaLabel
                }
              />
              <SiteContainer className="!pl-6 !pr-0 2md:!pl-12 lg:!px-12 HomeSliderRight">
                <Box as="div" className="mb-[0px]">
                  <EmblaCategorySlider
                    productcategories={
                      homeContentData?.containerData?.productcategories
                        ?.locationMap?.[storeRegion]?.categories
                    }
                  />
                </Box>
              </SiteContainer>
            </Box>
            {/*Shop fresh bread*/}

            <Box as="div" className="recipeouter bg-brandWhite">
              <SectionTitle
                as="h2"
                title={
                  homeContentData?.containerData?.sectionheadinglink_308587068
                    ?.heading
                }
                ctaText={
                  homeContentData?.containerData?.sectionheadinglink_308587068
                    ?.ctatext
                }
                ctaLink={
                  homeContentData?.containerData?.sectionheadinglink_308587068
                    ?.ctalink
                }
                ctatarget={
                  homeContentData?.containerData?.sectionheadinglink_308587068
                    ?.ctatarget
                }
                ctalabel={
                  homeContentData?.containerData?.sectionheadinglink_308587068
                    ?.ctaAriaLabel
                }
              />
              <SiteContainer className=" !pl-6 !pr-0 2md:!pl-12 lg:!px-12 ">
                <FreshBread
                  columnControl={
                    homeContentData?.containerData?.columncontrol?.[":items"]
                  }
                  displayedFrom={"homeContentPage"}
                  homeProductData={homeProductData?.results?.[1]?.hits}
                  sectionTitle={
                    homeContentData?.containerData?.sectionheadinglink_308587068
                      ?.heading
                  }
                />
              </SiteContainer>
            </Box>

            {/*Catch up on the latest*/}

            <SectionTitle
              as="h2"
              title={
                homeContentData?.containerData?.sectionheadinglink_70793849
                  ?.heading
              }
              ctaText={
                homeContentData?.containerData?.sectionheadinglink_70793849
                  ?.ctatext
              }
              ctaLink={
                homeContentData?.containerData?.ssectionheadinglink_70793849
                  ?.ctalink
              }
              ctatarget={
                homeContentData?.containerData?.sectionheadinglink_70793849
                  ?.ctatarget
              }
              ctalabel={
                homeContentData?.containerData?.sectionheadinglink_70793849
                  ?.ctaAriaLabel
              }
            />
            {/* <SiteContainer className=" !pl-6 !pr-6 !lg:pr-0 2md:!pl-12 lg:!px-12 ">
              <LatestCatchUp
                columnControl={homeContentData?.containerData?.columncontrol_1133569690?.[":items"]}
              />
            </SiteContainer> */}

            <LatestCatchUpTiles
              columnControl={
                homeContentData?.containerData?.columncontrol_1133569690
              }
            />
          </Box>
          <Box>
            <AdSlot
              className="flex flex-col items-center justify-center pt-6 lg:hidden "
              id={adsScript?.[path]?.sobeys_homepage_bottom_728x90?.id}
            />
          </Box>
          <Box as="div" className="recipeouter bg-brandWhite">
            <SectionTitle
              as="h2"
              title={
                homeContentData?.containerData?.sectionheadinglink_962894225
                  ?.heading || "Recipes for you"
              }
              ctaText={
                homeContentData?.containerData?.sectionheadinglink_962894225
                  ?.ctatext || "View All"
              }
              ctaLink={
                homeContentData?.containerData?.sectionheadinglink_962894225
                  ?.ctaLink || "/recipes"
              }
              ctatarget={
                homeContentData?.containerData?.sectionheadinglink_962894225
                  ?.ctatarget || "_self"
              }
              ctalabel={
                homeContentData?.containerData?.sectionheadinglink_962894225
                  ?.ctaAriaLabel
              }
            />
            <SiteContainer className="!pl-6 !pr-0 2md:!pl-12 lg:!px-12">
              <Recipe
                homepageBanner={{
                  banner:
                    homeContentData?.containerData?.containerData
                      ?.columncontrol_1571525747?.[":items"]?.["column-1"]?.[
                      ":items"
                    ]?.["bscards"],
                  recipeheading:
                    homeContentData?.containerData?.containerData
                      ?.sectionheadinglink_962894225,
                }}
                homePageRecipeData={homeContentData?.containerData?.containerData?.columncontrol_1571525747?.[
                  ":items"
                ]?.["column-2"]?.[":items"]?.["recipesforyou"]?.[
                  "recipeDetailsList"
                ]?.map((recipe: any) => ({
                  ...recipe,
                  objectID: recipe.id,
                  featuredImage: recipe.image,
                }))}
              />
            </SiteContainer>
          </Box>
          <Box
            as="div"
            className="moreItems bg-brandWhite  pb-[24px] lg:pb-[48px]"
          >
            <SectionTitle
              as="h2"
              title={
                homeContentData?.containerData?.sectionheadinglink_106813687
                  ?.heading
              }
              ctaText={
                homeContentData?.containerData?.sectionheadinglink_106813687
                  ?.ctatext
              }
              ctaLink={
                homeContentData?.containerData?.sectionheadinglink_106813687
                  ?.ctaLink
              }
              ctatarget={
                homeContentData?.containerData?.sectionheadinglink_106813687
                  ?.ctatarget
              }
              ctalabel={
                homeContentData?.containerData?.sectionheadinglink_106813687
                  ?.ctaAriaLabel
              }
            />
            <SiteContainer className=" !pl-6 !pr-6 !lg:pr-0 2md:!pl-12 lg:!px-12 ">
              <MoreItems
                columnControl={
                  homeContentData?.containerData?.columncontrol_605907324?.[
                    ":items"
                  ]
                }
              />
            </SiteContainer>

            {showFlyerOffers &&
              homeContentData?.containerData?.sectionheadinglink_1011728735 && (
                <SectionTitle
                  as="h2"
                  title={
                    homeContentData?.containerData
                      ?.sectionheadinglink_1011728735?.heading
                  }
                  ctaText={
                    homeContentData?.containerData
                      ?.sectionheadinglink_1011728735?.ctatext
                  }
                  ctaLink={
                    homeContentData?.containerData
                      ?.sectionheadinglink_1011728735?.ctalink
                  }
                  ctatarget={
                    homeContentData?.containerData
                      ?.sectionheadinglink_1011728735?.ctatarget
                  }
                  ctalabel={
                    homeContentData?.containerData
                      ?.sectionheadinglink_1011728735?.ctaAriaLabel
                  }
                />
              )}
            {showFlyerOffers && homeContentData?.containerData?.placeholder && (
              <SiteContainer className=" !pl-6 !pr-0 2md:!pl-12 lg:!px-12 overflow-hidden ">
                <Box as="div" className="mb-[0]">
                  <Row>
                    <Columns className="col-12 col-sm-12 col-lg-12 col-xl-12">
                      <EmblaFlyerOfferSlider
                        base={1.2}
                        xsm={2.2}
                        sm={2.2}
                        md={3.4}
                        lg={4}
                        xl={4}
                        xml={5}
                        xxl={6}
                      />
                    </Columns>
                  </Row>
                </Box>
              </SiteContainer>
            )}
            {showMassOffers &&
              homeContentData?.containerData?.sectionheadinglink_1651730460 && (
                <SectionTitle
                  as="h2"
                  title={
                    homeContentData?.containerData
                      ?.sectionheadinglink_1651730460?.heading
                  }
                  ctaText={
                    homeContentData?.containerData
                      ?.sectionheadinglink_1651730460?.ctatext
                  }
                  ctaLink={
                    homeContentData?.containerData
                      ?.sectionheadinglink_1651730460?.ctalink
                  }
                  ctatarget={
                    homeContentData?.containerData
                      ?.sectionheadinglink_1651730460?.ctatarget
                  }
                  ctalabel={
                    homeContentData?.containerData
                      ?.sectionheadinglink_1651730460?.ctaAriaLabel
                  }
                />
              )}
            {showMassOffers &&
              homeContentData?.containerData?.placeholder_1516833833 && (
                <SiteContainer className=" !pl-6 !pr-0 2md:!pl-12 lg:!px-12 overflow-hidden ">
                  <Box as="div" className="mb-[0]">
                    <Row>
                      <Columns className="col-12 col-sm-12 col-lg-12 col-xl-12">
                        <EmblaMassOfferSlider
                          base={1.2}
                          xsm={2.2}
                          sm={2.2}
                          md={3.4}
                          lg={4}
                          xl={4}
                          xml={5}
                          xxl={6}
                        />
                      </Columns>
                    </Row>
                  </Box>
                </SiteContainer>
              )}
            {showTrendingProducts &&
              homeContentData?.containerData?.sectionheadinglink_1236224592 && (
                <SectionTitle
                  as="h2"
                  title={
                    homeContentData?.containerData
                      ?.sectionheadinglink_1236224592?.heading
                  }
                  ctaText={
                    homeContentData?.containerData
                      ?.sectionheadinglink_1236224592?.ctatext
                  }
                  ctaLink={
                    homeContentData?.containerData
                      ?.sectionheadinglink_1236224592?.ctalink
                  }
                  ctatarget={
                    homeContentData?.containerData
                      ?.sectionheadinglink_1236224592?.ctatarget
                  }
                  ctalabel={
                    homeContentData?.containerData
                      ?.sectionheadinglink_1236224592?.ctaAriaLabel
                  }
                />
              )}
            {showTrendingProducts &&
              homeContentData?.containerData?.placeholder_1405253123 && (
                <SiteContainer className=" !pl-6 !pr-0 2md:!pl-12 lg:!px-12 overflow-hidden ">
                  <Box as="div" className="mb-[0]">
                    <Row>
                      <Columns className="col-12 col-sm-12 col-lg-12 col-xl-12">
                        <EmblaTrendingProductSlider
                          base={1.2}
                          xsm={2.2}
                          sm={2.2}
                          md={3.4}
                          lg={4}
                          xl={4}
                          xml={5}
                          xxl={6}
                        />
                      </Columns>
                    </Row>
                  </Box>
                </SiteContainer>
              )}

            {showSpecificDeals &&
              homeContentData?.containerData?.sectionheadinglink_50289148 && (
                <SectionTitle
                  as="h2"
                  title={
                    homeContentData?.containerData?.sectionheadinglink_50289148
                      ?.heading
                  }
                  ctaText={
                    homeContentData?.containerData?.sectionheadinglink_50289148
                      ?.ctatext
                  }
                  ctaLink={
                    homeContentData?.containerData?.sectionheadinglink_50289148
                      ?.ctalink
                  }
                  ctatarget={
                    homeContentData?.containerData?.sectionheadinglink_50289148
                      ?.ctatarget
                  }
                  ctalabel={
                    homeContentData?.containerData?.sectionheadinglink_50289148
                      ?.ctaAriaLabel
                  }
                />
              )}
            {showSpecificDeals &&
              homeContentData?.containerData?.placeholder_355931160 && (
                <SiteContainer className=" !pl-6 !pr-0 2md:!pl-12 lg:!px-12 overflow-hidden ">
                  <Box as="div" className="mb-[0]">
                    <Row>
                      <Columns className="col-12 col-sm-12 col-lg-12 col-xl-12">
                        <EmblaSpecificDealsSlider
                          base={1.2}
                          xsm={2.2}
                          sm={2.2}
                          md={3.4}
                          lg={4}
                          xl={4}
                          xml={5}
                          xxl={6}
                        />
                      </Columns>
                    </Row>
                  </Box>
                </SiteContainer>
              )}
          </Box>
        </Box>
      )}
    </>
  );
}
