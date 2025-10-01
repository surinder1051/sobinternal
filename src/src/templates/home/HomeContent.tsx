import { SiteContainer } from "@/components/Container";
import ImageWrapper from "@/components/ImageWrapper";
import Link from "next/link";
import SectionTitle from "./_components/Content/SectionTitle";
import {
  CategorySliderWrapper,
  FlyerOffersWrapper,
  FreshBreadWrapper,
  HeroSliderWrapper,
  MassoffersWrapper,
  ShopSliderWrapper,
  SpecificDeals,
  TrendingProductsWrapper,
} from "./Sliders";
import AdSlot from "@/helpers/gpt";
import { adsScript } from "@/utils/adsTempConstant";
import OffersCarousal from "./_components/Content/OffersCarousal";
import LatestCatchUpTiles from "./_components/Content/LatestCatchupTilesDynamic/LatestCatchupTiles";
import Recipe from "./_components/Content/RecipeCarousal";
import MoreItems from "./_components/Content/MoreItemsCTA";
import { formatCategoryForURL } from "@/helpers/productsFilterHelper";

export default function HomeContent({ aemData }: any) {
  return (
    <>
      {/* <div id="start-of-content" className="p-0 m-0"></div> */}
      <HeroSliderWrapper
        carouselWrapperData={aemData?.containerData?.containerData?.carousel}
      />
      <div className="col-12 px-0" />
      <SectionTitle
        as="h1"
        title={
          aemData?.containerData?.containerData?.sectionheadinglink?.heading
        }
        ctaText={
          aemData?.containerData?.containerData?.sectionheadinglink?.ctatext
        }
        ctaLink={
          formatCategoryForURL(aemData?.containerData?.containerData?.sectionheadinglink?.ctalink)
        }
        ctatarget={
          aemData?.containerData?.containerData?.sectionheadinglink?.ctatarget
        }
        ctalabel={
          aemData?.containerData?.containerData?.sectionheadinglink
            ?.ctaAriaLabel
        }
      />
      <SiteContainer className=" !pl-6 !pr-0 2md:!pl-12 lg:!px-12 overflow-hidden min-h-[280px]">
        <div className="mb-[0] min-h-[270px]">
          {/* Replaced Row with a div with flexbox for row-like behavior */}
          <div className="flex flex-wrap -mx-2 min-h-[250px]">
            <ShopSliderWrapper aemData={aemData} />
          </div>
        </div>
      </SiteContainer>
      <SiteContainer>
        <div className="flex flex-col items-center justify-center mt-[24px] md:mt-0 py-0">
          <div className="flex flex-col items-center justify-center xl:items-center xl:justify-center md:pt-6 lg:pt-12 w-full">
            <>
              <div className="w-full [&_div>div>iframe]:w-full">
                <AdSlot
                  id={adsScript?.["/"]?.leaderboard_A?.id}
                  className="w-full"
                />
              </div>
              <div className="mt-0">
                <AdSlot id={adsScript?.["/"]?.leaderboard_B?.id} />
              </div>
            </>
          </div>
        </div>
      </SiteContainer>
      <SectionTitle
        as="h2"
        title={
          aemData?.containerData?.containerData?.sectionheadinglink_44843410
            ?.heading
        }
        ctaText={
          aemData?.containerData?.containerData?.sectionheadinglink_44843410
            ?.ctatext
        }
        ctaLink={
          aemData?.containerData?.containerData?.sectionheadinglink_44843410
            ?.ctalink
        }
        ctatarget={
          aemData?.containerData?.containerData?.sectionheadinglink_44843410
            ?.ctatarget
        }
        ctalabel={
          aemData?.containerData?.containerData?.sectionheadinglink_44843410
            ?.ctaAriaLabel
        }
      />
      <SiteContainer className=" !pl-6 !pr-0 2md:!pl-12 lg:!px-12 HomeSliderRight">
        <div className="mb-[48px] offer-carousal">
          <OffersCarousal
            headingParam={
              aemData?.containerData?.sectionheadinglink_44843410?.heading ??
              "Scene+ Offers Just For You"
            }
          />
        </div>
      </SiteContainer>
      <div
        id="Categories"
        className="bg-grey100 pb-[18px] md:pb-[24px] pt-[10px] lg:pb-[48px]"
      >
        <SectionTitle
          title={
            aemData?.containerData?.containerData?.productcategories?.title
          }
          ctaText={
            aemData?.containerData?.containerData?.productcategories
              ?.viewalltitle
          }
          ctaLink={
            aemData?.containerData?.containerData?.productcategories
              ?.viewalllink
          }
          ctatarget={
            aemData?.containerData?.containerData?.productcategories
              ?.viewalltarget ?? ""
          }
          ctalabel={
            aemData?.containerData?.containerData?.productcategories
              ?.ctaAriaLabel
          }
        />
        <SiteContainer className="!pl-6 !pr-0 2md:!pl-12 lg:!px-12 HomeSliderRight">
          <div className="mb-[0px]">
            <CategorySliderWrapper aemData={aemData} />
          </div>
        </SiteContainer>
      </div>
      {/*Shop fresh bread*/}
      <div className="recipeouter bg-brandWhite">
          <SectionTitle
            as="h2"
            title={
              aemData?.containerData?.containerData
                ?.sectionheadinglink_308587068?.heading
            }
            ctaText={
              aemData?.containerData?.containerData
                ?.sectionheadinglink_308587068?.ctatext
            }
            ctaLink={
              formatCategoryForURL(aemData?.containerData?.containerData
                ?.sectionheadinglink_308587068?.ctalink)
            }
            ctatarget={
              aemData?.containerData?.containerData
                ?.sectionheadinglink_308587068?.ctatarget
            }
            ctalabel={
              aemData?.containerData?.containerData
                ?.sectionheadinglink_308587068?.ctaAriaLabel
            }
          />
          <SiteContainer className=" !pl-6 !pr-0 2md:!pl-12 lg:!px-12 ">
            <FreshBreadWrapper aemData={aemData} />
          </SiteContainer>
        </div>
 
      <SectionTitle
        as="h2"
        title={
          aemData?.containerData?.containerData?.sectionheadinglink_70793849
            ?.heading
        }
        ctaText={
          aemData?.containerData?.containerData?.sectionheadinglink_70793849
            ?.ctatext
        }
        ctaLink={
          aemData?.containerData?.containerData?.ssectionheadinglink_70793849
            ?.ctalink
        }
        ctatarget={
          aemData?.containerData?.containerData?.sectionheadinglink_70793849
            ?.ctatarget
        }
        ctalabel={
          aemData?.containerData?.containerData?.sectionheadinglink_70793849
            ?.ctaAriaLabel
        }
      />
      <LatestCatchUpTiles
        columnControl={
          aemData?.containerData?.containerData?.columncontrol_1133569690
        }
      />
      <div>
        <AdSlot
          className="flex flex-col items-center justify-center pt-6 lg:hidden "
          id={adsScript?.["/"]?.sobeys_homepage_bottom_728x90?.id}
        />
      </div>
      <div className="recipeouter bg-brandWhite">
        <SectionTitle
          as="h2"
          title={
            aemData?.containerData?.containerData?.sectionheadinglink_962894225
              ?.heading || "Recipes for you"
          }
          ctaText={
            aemData?.containerData?.containerData?.sectionheadinglink_962894225
              ?.ctatext || "View All"
          }
          ctaLink={
            aemData?.containerData?.containerData?.sectionheadinglink_962894225
              ?.ctaLink || "/recipes"
          }
          ctatarget={
            aemData?.containerData?.containerData?.sectionheadinglink_962894225
              ?.ctatarget || "_self"
          }
          ctalabel={
            aemData?.containerData?.containerData?.sectionheadinglink_962894225
              ?.ctaAriaLabel
          }
        />
        <SiteContainer className="!pl-6 !pr-0 2md:!pl-12 lg:!px-12">
          <Recipe
            homepageBanner={{
              banner:
                aemData?.containerData?.containerData
                  ?.columncontrol_1571525747?.[":items"]?.["column-1"]?.[
                  ":items"
                ]?.["bscards"],
              recipeheading:
                aemData?.containerData?.containerData
                  ?.sectionheadinglink_962894225,
            }}
            homePageRecipeData={aemData?.containerData?.containerData?.columncontrol_1571525747?.[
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
      </div>
      <div className="moreItems bg-brandWhite  pb-[24px] lg:pb-[48px]">
        <SectionTitle
          as="h2"
          title={
            aemData?.containerData?.containerData?.sectionheadinglink_106813687
              ?.heading
          }
          ctaText={
            aemData?.containerData?.containerData?.sectionheadinglink_106813687
              ?.ctatext
          }
          ctaLink={
            aemData?.containerData?.containerData?.sectionheadinglink_106813687
              ?.ctaLink
          }
          ctatarget={
            aemData?.containerData?.containerData?.sectionheadinglink_106813687
              ?.ctatarget
          }
          ctalabel={
            aemData?.containerData?.containerData?.sectionheadinglink_106813687
              ?.ctaAriaLabel
          }
        />
        <SiteContainer className=" !pl-6 !pr-6 !lg:pr-0 2md:!pl-12 lg:!px-12 ">
          <MoreItems
            columnControl={
              aemData?.containerData?.containerData?.columncontrol_605907324?.[
                ":items"
              ]
            }
          />
        </SiteContainer>
        {aemData?.containerData?.containerData
          ?.sectionheadinglink_1011728735 ? (
          <FlyerOffersWrapper aemData={aemData} />
        ) : null}
        {aemData?.containerData?.containerData
          ?.sectionheadinglink_1651730460 ? (
          <MassoffersWrapper aemData={aemData} />
        ) : null}
        {aemData?.containerData?.containerData
          ?.sectionheadinglink_1236224592 ? (
          <TrendingProductsWrapper aemData={aemData} />
        ) : null}
        {aemData?.containerData?.containerData?.sectionheadinglink_50289148 ? (
          <SpecificDeals aemData={aemData} />
        ) : null}
      </div>
    </>
  );
}
