import { AemSearchDropDown, AemSearchResults } from "@/utils/types/aem";
import { SiteContainer } from "../Container";
import HeaderLogo from "./HeaderLogo";
import StoreLocatorDesktopWrapper from "./Desktop/StoreLocatorWrapper";
import SearchWrapper from "./Desktop/SearchWrapper";
import PrimaryList from "./PrimaryList";
import HamburgerMenu from "./Mobile/hamburgerMenu";
import MobileSearchWrapper from "./Mobile/SearchWrapper";
import StoreAndInfo from "./Mobile/StoreAndInfo";
import MobileCategory from "./MobileCategory";
import MegaMenu from "./MegaMenu";
import MegaBar from "./Desktop/MegaBar";
import HeaderTopBar from "./AlertBar";
import UserPoints from "./UserPoints";
import {
  fetchAemContent,
  fetchAemSearchDropDownData,
  fetchAemSearchResultsData,
  fetchHeaderFooterData,
} from "@/services/aem";
import { AEM_DATA_PATH } from "@/utils/constant";
import { fetchHeaderContent } from "@/utils/SceneContent";

export default async function Header() {
  const [
    headerContentData,
    sceneContentData,
    dropdown,
    resultsPage,
    quickLinks,
    storeLocatorData,
  ] = await Promise.all([
    fetchHeaderFooterData(AEM_DATA_PATH.HEADER_DATA),
    fetchAemContent(AEM_DATA_PATH.SCENE_PLUS_DETAILS, "ScenePlusContent"),
    fetchAemSearchDropDownData(),
    fetchAemSearchResultsData(),
    fetchHeaderContent(),
    fetchAemContent(AEM_DATA_PATH.STORE_LOCATOR_DETAILS),
  ]);
  const searchStaticAEMData = {
    dropdown,
    resultsPage,
  } as unknown as {
    dropdown: AemSearchDropDown;
    resultsPage: AemSearchResults;
  };
  const headerData = headerContentData?.data;
  return (
    <header className="sticky top-0 z-20 w-full left-0">
      <HeaderTopBar />
      <div className="bg-brandSecondary py-3">
        <SiteContainer>
          <div className="row">
            <div className="col col-12">
              <div className="relative flex w-full max-w-none items-center justify-between lg:justify-normal">
                <div className="nav-toggle-bar lg:hidden flex justify-start items-center gap-[16px]">
                  <div className="nav-toggle-icon h-full w-auto flex items-center justify-center cursor-pointer">
                    <HamburgerMenu
                      headerData={headerData}
                      searchStaticAEMData={searchStaticAEMData}
                      quickLinks={quickLinks}
                      mobileLogoImage={headerData["header"]?.mobilelogoImage}
                    />
                  </div>
                </div>
                <div className="mr-4 2lg:mr-6 hidden w-full ml-6 lg:ml-0 lg:w-auto md:flex">
                  <HeaderLogo
                    // setIsPanelOpen={setIsPanelOpen}
                    headerData={headerData["header"]}
                  />
                </div>

                <StoreLocatorDesktopWrapper
                  storeLocatorData={storeLocatorData}
                />
                <SearchWrapper
                  headerData={headerData}
                  searchStaticAEMData={searchStaticAEMData}
                />
                <div className="lg:hidden">
                  <UserPoints />
                </div>
                <div className=" justify-start hidden lg:flex 5xl:ml-10">
                  <div className="text-brandWhite flex items-center justify-between md:gap-[18px]  2lg:gap-[32px] text-sm">
                    <PrimaryList headerData={headerData["header"]} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </SiteContainer>
      </div>
      <div
        // ${isSearchQuery || !isHomePage ? "border-b-[1px] border-grey350" : ""}
        className={`top-header mb:pb-[12px] py-1 hidden lg:block bg-brandWhite border-b-[1px] border-grey350`}
      >
        <SiteContainer className="px-6 2md:px-12 !max-w-[1536px]">
          <div className="row">
            <div className="col-9 flex items-center">
              <div className="">
                <MegaMenu headerData={headerData["navigation_879072575"]} />
              </div>
            </div>
            <div className="col-3 gap-2 flex justify-end">
              <div className="header-nav-user gap-[4px] flex items-center ml-auto">
                <MegaBar sceneContentData={sceneContentData} headerData={headerData?.["userprofile"]} />
              </div>
            </div>
          </div>
        </SiteContainer>
      </div>
      <div
        className={`block lg:hidden mobile-show relative bg-brandWhite  border-b-[1px] border-grey350`}
      >
        <SiteContainer className="px-6 2md:px-12">
          <div className="flex-1 hidden tab-search  [&_.dropDown]:z-[99999] md:block lg:hidden pt-[12px]  z-[9]">
            <MobileSearchWrapper
              headerData={headerData}
              searchStaticAEMData={searchStaticAEMData}
            />
          </div>
          <StoreAndInfo storeLocatorData={storeLocatorData}  headerData={headerData?.["userprofile"]}/>
        </SiteContainer>
        <div>
          <div
            className={
              "top-header-action-icons py-[12px] md:hidden bg-brandWhite border-t-[1px] border-grey350"
            }
          >
            <MobileCategory />
          </div>
        </div>
      </div>
    </header>
  );
}
