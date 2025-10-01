"use client";
import { useEffect, useCallback, useState } from "react";
import { addDataLayer } from "@/helpers/dataLayer";
import { SlidePanel, Text } from "@dxp-feed/ui";
import React from "react";
// This is the hook we need to examine:
import useMediaQuery from "@/utils/hooks/useMediaQuery";
import ImageWrapper from "@/components/ImageWrapper";
import Link from "@/components/Link";
import { Search } from "../Search/GlobalSearch";
import MegaMenu from "../MegaMenu";
import { AemSearchDropDown, AemSearchResults } from "@/utils/types/aem";
import QuickMenu from "./QuickMenu";

const HamburgerMenu = ({
  headerData,
  searchStaticAEMData,
  quickLinks,
  mobileLogoImage
}: {
  headerData: any;
  mobileLogoImage: string;
  searchStaticAEMData: {
    dropdown: AemSearchDropDown;
    resultsPage: AemSearchResults;
  };
  quickLinks: any;
}) => {
  const [isPanelOpen, setIsPanelOpen] = useState(false);
  const mediaQueryValue = useMediaQuery();
  const isMobile = typeof mediaQueryValue === 'number' ? mediaQueryValue <= 1023 : false;


  const togglePanel = useCallback(() => {
    setIsPanelOpen((prev: boolean) => !prev);
  }, []);
  useEffect(() => {
    const handler = () => {
      setIsPanelOpen(false);
    };
    window.addEventListener("guide-activated", handler);
    return () => window.removeEventListener("guide-activated", handler);
  }, []);
  useEffect(() => {
    if (isPanelOpen && isMobile) {
      document.body.classList.add("noScroll");
    } else {
      document.body.classList.remove("noScroll");
    }
    return () => {
      document.body.classList.remove("noScroll");
    };
  }, [isPanelOpen, isMobile]);

  // Memoized callback for hamburger click
  const handleHamburgerClick = useCallback(() => {
    togglePanel();
  }, [togglePanel]);

  const handleLogoClick = useCallback(() => {
    setIsPanelOpen(false);
  }, []);

  if (!isMobile) {
    return null;
  }

  return (
    <div>
      <div className="z-40">
        <button
          aria-label="click here to open menu"
          onClick={() => {
            addDataLayer({
              event: "button_click",
              click_text: "Hamburger_click",
              click_url: "nav_bar",
              page_title: document.title,
            });
            handleHamburgerClick()
          }}
        >
          <Text
            as="span"
            className="icon-toggle text-[18px] text-brandWhite"
          ></Text>
        </button>

        <SlidePanel
          side="left"
          isOpen={isPanelOpen}
          className="w-full Navigation-menu left-0 right-0 z-[99999] sm:w-[60%] overflow-hidden overflow-y-scroll scroll-touch bg-brandWhite h-full"
          overlayClass="bg-overlay"
          onClose={togglePanel}
        >
          <div className="flex px-6 py-4 relative">
            <div>
              <Link
                href="/"
                onClick={handleLogoClick}
                aria-label={"Sobeys Logo Mobile"}
              >
                <ImageWrapper
                  src={`${process.env.NEXT_PUBLIC_AEM_PATH_URL}${mobileLogoImage || ""}`}
                  alt={headerData?.logoalt || "Sobeys Logo"}
                  width="98"
                  height="48"
                  className="w-[98px] min-h-auto"
                />
              </Link>
            </div>

            <button
              aria-label="Click here to close menu"
              onClick={handleHamburgerClick}
            >
              <Text
                as="span"
                className="icon-close text-[18px] absolute right-6 top-6"
              ></Text>
            </button>
          </div>
          <Search
            isMobile
            className="px-6 mobile-hamburger-search [&_.dropDown]:!max-w-[calc(100%-50px)]"
            placeholder="Search"
            searchStaticAEMData={searchStaticAEMData}
            setIsPanelOpen={setIsPanelOpen}
          />
          <div className="relative bg-brandWhite">
            <MegaMenu headerData={headerData["navigation_879072575"]} setIsPanelOpen={setIsPanelOpen} />
            <div className="mobile-menu-category">
              <QuickMenu quickLink={quickLinks} />
            </div>
          </div>
        </SlidePanel>
      </div>
    </div>
  );
};

export default HamburgerMenu;