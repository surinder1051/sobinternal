import "@/styles/home.css";
import { Box } from "@dxp-feed/ui/Box";
import OffersCarousal from "@/templates/home/_components/Content/OffersCarousal";
import Recipe from "@/templates/home/_components/Content/RecipeCarousal";
import MoreItems from "@/templates/home/_components/Content/MoreItemsCTA";
import FreshBread from "@/templates/home/_components/Content/FreshBread";
import LatestCatchUp from "@/templates/home/_components/Content/LatestCatchupTiles";
import { Columns } from "@dxp-feed/ui/Columns";
import EmblaMainSlider from "@/templates/slider/emblaMainSlider";
import EmblaShopSlider from "@/templates/slider/emblaShopSlider";
import { SiteContainer } from "@/components/Container";
import AdSlot from "@/helpers/gpt";
import { adsScript } from "@/utils/adsTempConstant";
import {
  useAppSelector,
  useEffect,
  useState,
} from "@/utils/hooks/reactUseCustomHooks";
import useMediaQuery from "@/utils/hooks/useMediaQuery";
import SectionTitle from "./_components/Content/SectionTitle";
import Loader from "@/components/Loader";
import { useGigya } from "@dxp-feed/gigya";
import { fetchSecondryContainerData } from "@/services/aem";
import EmblaCategorySlider from "../slider/emblaCategorySlider";
import RmnLatestCatchUp from "./_components/Content/RmnLatestCatchupTiles";

export default function RmnContent() {
  const path = useAppSelector((state) => state?.adsSclice?.page ?? "");
  const width = useMediaQuery();
  const { loggedIn: userLoggedIn } = useAppSelector(
    (state) => state.gigyaslice
  );
  const [homeContentData, setHomeContentData] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const { gigya, isLoaded } = useGigya();
  useEffect(() => {
    fetchSecondryContainerData()
      .then((data) => {
        setHomeContentData(data);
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
    }
  }, [userLoggedIn, isLoaded, gigya]);
  

  return (
    <>
      {isLoading && homeContentData ? (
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
          <Box as="div" className="topslide">
            <Columns className="col-12 px-0">
              <EmblaMainSlider
                carouselData={
                  homeContentData?.containerData?.carousel?.carouselList || []
                }
              />
              {/* <AdSlot id={adsScriptLayout?.HomePage_CustomAd?.id} /> */}
            </Columns>
            <SectionTitle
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
            />
            <SiteContainer className=" !pl-6 !pr-0 2md:!pl-12 lg:!px-12 ">
              <Box as="div" className="mb-[0]">
                <EmblaShopSlider productIds={homeContentData?.containerData?.featuredproducts?.productIds} />
              </Box>
            </SiteContainer>
            <Box
              as="div"
              className="flex flex-col items-center justify-center py-0"
            >
              <Box
                as="div"
                className="flex flex-col items-center justify-center pt-12"
              >
                <Box as="div" className="[&_div>div>iframe]:rounded-[12px]">
                  <AdSlot
                    id={adsScript?.[path]?.leaderboard_A?.id}
                    width={width ? width - 40 + "px" : "0px"}
                  />
                </Box>
                <Box as="div" className="mt-0">
                  <AdSlot id={adsScript?.[path]?.leaderboard_B?.id} />
                </Box>
              </Box>
            </Box>
            <SectionTitle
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
            />
            <SiteContainer className=" !pl-6 !pr-0 2md:!pl-12 lg:!px-12 ">
              <Box as="div" className="mb-[48px] relative">
                <OffersCarousal />
              </Box>
            </SiteContainer>
            <Box
              as="div"
              className="bg-[#F4F4F4] pb-[18px] md:pb-[24px] pt-[10px] lg:pb-[48px]"
            >
              <SectionTitle
                title={homeContentData?.containerData?.productcategories?.title}
                ctaText={
                  homeContentData?.containerData?.productcategories
                    ?.viewalltitle
                }
                ctaLink="#"
                ctatarget=""
              />

              <SiteContainer className=" !pl-6 !pr-0 2md:!pl-12 lg:!px-12 HomeSliderRight">
                <Box as="div" className="mb-[0px]">
           
                  <EmblaCategorySlider productcategories={homeContentData?.containerData?.productcategories?.categorieslist}/>
                </Box>
              </SiteContainer>
            </Box>
            {/*Shop fresh bread*/}

            <Box as="div" className="recipeouter bg-brandWhite">
              <SectionTitle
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
              />
              <SiteContainer className=" !pl-6 !pr-0 2md:!pl-12 lg:!px-12 ">
                <FreshBread
                    columnControl={homeContentData?.containerData?.columncontrol?.[":items"]}  
                    productIds={homeContentData?.containerData?.columncontrol?.[":items"]?.["column-2"]?.[":items"]?.featuredproducts?.productIds}               
                    />
              </SiteContainer>
            </Box>

            {/*Catch up on the latest*/}

            <SectionTitle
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
            />
            <SiteContainer className=" !pl-6 !pr-6 !lg:pr-0 2md:!pl-12 lg:!px-12 ">
              <RmnLatestCatchUp
                columnControl={
                  homeContentData?.containerData?.columncontrol_1133569690?.[
                    ":items"
                  ]
                }
              />
            </SiteContainer>
          </Box>
          <Box>
            {/* <AdSlot  className="flex flex-col items-center justify-center py-6 lg:hidden " id={adsScript?.[path]?.sobeys_homepage_bottom_728x90?.id} /> */}
          </Box>
          <Box as="div" className="recipeouter bg-brandWhite">
            <SectionTitle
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
          <Box as="div" className="moreItems bg-brandWhite">
            <SectionTitle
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
          </Box>
        </Box>
      )}
    </>
  );
}
