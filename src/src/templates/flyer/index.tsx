"use client";
import React, {
  SyntheticEvent,
  useEffect,
  useState,
  useRef,
  useCallback,
  useMemo,
} from "react";
import {
  Breadcrumb,
  BreadcrumbProvider,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbSeparator,
} from "@dxp-feed/ui/Breadcrumb";
import { Row } from "@dxp-feed/ui/Row";
import { Box } from "@dxp-feed/ui/Box";
import { Columns } from "@dxp-feed/ui/Columns";
import { Text } from "@dxp-feed/ui/Text";
import axios from "axios";
import { getFromLocalStorage } from "@/helpers/storageHelper";
import { SiteContainer } from "@/components/Container";
import { storeInfoId, formatDateRange } from "@/helpers/useCommonFunctions";
import { Button } from "@dxp-feed/ui/Button";
import { useAppDispatch, useAppSelector } from "@/utils/hooks/reactUseCustomHooks";
import FlyerTab from "./_components/FlyerTab";
import { flyerEvents } from "@/components/FlyerIframe";
import { useRouter, useSearchParams } from "next/navigation";
import { Radio } from "@dxp-feed/ui";
import ImageWrapper from "@/components/ImageWrapper";
import { generateNonce } from "@/helpers/noncehelper";
import { FLYER_CONSTANTS, INVALID_STORE_CODE, WEEKLY_FLYER } from "@/utils/constant";
import AEMBreadcrumb from "@/components/AEMBreadcrumb";
import { parseHtmlContent } from "@/utils/cleanHTML";
import { setOtherStoreInfo } from "@/utils/redux/storeLocator";

// Define interface for flyer data
interface FlyerData {
  id: string;
  publication_id?: string;
  valid_from: string;
  valid_to: string;
  title?: string;
  name: string;
  // Add other fields that might be in your API response
}

export default function FlyerMain({ aemData }: any) {

  const isDropdownOpen = useAppSelector(state => state.otherStoreInfo.isDropdownOpen)
  const dispatch = useAppDispatch();

  const store_info: any = getFromLocalStorage("store");
  const store_location = store_info?.locationName || "Laird & Wicksteed";
  const searchParams = useSearchParams();
  const store_code =
    searchParams.get("set_preferred_store_number") ??
    store_info?.storeNumber ??
    process.env.NEXT_PUBLIC_STORE_ID;
  const [flyers, setFlyers] = useState<FlyerData[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [isGrid, setIsGrid] = useState(true);
  const [selectedOption, setSelectedOption] = useState("");
  const [selectedDate, setSelectedDate] = useState("");
  const [apiLoaded, setApiLoaded] = useState(false);
  const [invalidStore, setInvalidStore] = useState(false);
  const [currentPublicationId, setCurrentPublicationId] = useState<
    string | null
  >(null);
  const dropdownRef = useRef<HTMLDivElement | null>(null);
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const locale = process.env.NEXT_PUBLIC_LOCALE; // Default locale
  const router = useRouter();
  const userSession = useAppSelector((state) => state.gigyaslice);

  const breadcrumbData = [
    { text: "Home", href: "/" },
    { text: "Flyers", href: null },
  ];
  const storeCode = useMemo(() => storeInfoId(store_code), [store_code]);

  // Helper function to consistently extract publication ID
  const extractPublicationId = useCallback((flyer: FlyerData): string => {
    return (
      flyer.publication_id ||
      (flyer as any)["publication-id"] ||
      (flyer as any).publicationId ||
      flyer.id
    );
  }, []);

  // Function to close dropdown when clicking outside
  const handleClickOutside = (event: MouseEvent) => {
    if (
      dropdownRef.current &&
      !dropdownRef.current.contains(event.target as Node) &&
      buttonRef.current &&
      !buttonRef.current.contains(event.target as Node)
    ) {
      setIsOpen(false);
    }
  };
  const fetchData = async (storeCode: string) => {
    try {
      const response = await axios.get(`/api/flipRequest`, {
        params: {
          locale: locale,
          store_code: storeCode,
          display_type: "all",
        },
        headers: {
          "x-nonce-token": generateNonce(),
        },
      });
      return response;
    } catch (error) {
      // console.log(error)
    }
  }

  // Fetch flyer data from the API using our new API route
  const fetchFlyerData = useCallback(async () => {
    try {
      const response = await fetchData(storeCode);

      const apiData = response?.data?.response;
      let flyerData: FlyerData[] = [];

      if (apiData?.code == INVALID_STORE_CODE) {
        const response = await fetchData(process.env.NEXT_PUBLIC_STORE_ID as string);
        const responseData = response?.data?.response;
        flyerData = responseData?.flyer_pdf_data;
      }
      else {
        flyerData = apiData?.flyer_pdf_data;
      }

      setFlyers(flyerData);
      if (flyerData?.length > 0) {
        const firstFlyer = flyerData?.[0];
        const validFrom = new Date(firstFlyer.valid_from);
        const validTo = new Date(firstFlyer.valid_to);
        const formattedDateRange = formatDateRange(validFrom, validTo);
        setSelectedOption(formattedDateRange);
        const flyerSort = flyerData?.filter((itm) => itm?.name?.toLowerCase()?.includes(WEEKLY_FLYER));
        const upcomingFlyer = flyerSort?.sort((a, b) =>
          new Date(a?.valid_from).getTime() - new Date(b?.valid_from).getTime()
        );
        if (upcomingFlyer?.length > 0) {
          const from = new Date(upcomingFlyer?.[0].valid_from);
          const to = new Date(upcomingFlyer?.[0]?.valid_to);
          const formattedRange = formatDateRange(from, to);
          setSelectedDate(formattedRange);
        }
        setApiLoaded(true);
        const publicationId = extractPublicationId(firstFlyer);
        setCurrentPublicationId(publicationId);
        flyerEvents.emit("flyerChanged", publicationId);
      } else {
        console.log("No flyer data available for store:", storeCode);
      }
    } catch (error) {
      console.error("Error fetching flyer data:", error);
    }
  }, [store_code, currentPublicationId]);

  // Updated handleSelection function to use publication IDs
  const handleSelection = (
    event: SyntheticEvent | React.KeyboardEvent,
    option: string,
    publicationId: string // Now using publicationId
  ) => {
    event.stopPropagation();
    // Only proceed if the selection is actually changing
    setSelectedOption(option);
    setApiLoaded(true);
    if (publicationId) {
      setCurrentPublicationId(publicationId);
      flyerEvents.emit("flyerChanged", publicationId);
    }

    setIsOpen(false);

    // Store reference to the dropdown trigger element before closing
    const dropdownTrigger = document.querySelector(
      '[aria-haspopup="listbox"]'
    ) as HTMLElement;
    // Return focus to the dropdown trigger when selection is made
    setTimeout(() => {
      if (dropdownTrigger) {
        dropdownTrigger.focus();
      }
    }, 0);
  };

  const toggleDropdown = (event: React.MouseEvent) => {
    // Prevent the click event from bubbling up to the document and triggering handleClickOutside
    event.stopPropagation();
    setIsOpen(!isOpen);
  };

  // Effect to handle store code changes
  useEffect(() => {
    setApiLoaded(false);
    setInvalidStore(false);
    fetchFlyerData();
  }, [store_code]); // Dependency on store_code only

  useEffect(() => {
    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen]);

  // Add this effect to manage focus when dropdown opens and add keyboard event listeners
  useEffect(() => {
    // Function to handle keyboard navigation for the entire dropdown
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;

      if (e.key === "Escape") {
        setIsOpen(false);
        buttonRef.current?.focus();
      }
    };

    // Focus the first option when dropdown opens
    if (isOpen && dropdownRef.current) {
      const firstOption = dropdownRef.current.querySelector(
        '[data-index="0"]'
      ) as HTMLElement;
      if (firstOption) {
        // Small delay to ensure the DOM is ready
        setTimeout(() => {
          firstOption.focus();
        }, 10);
      }

      // Add keyboard listener for escape key
      document.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, isDropdownOpen]);

  // Handle window focus events for potential refresh
  useEffect(() => {
    const handleFocus = () => {
      // Only refresh if we have no flyers but should have some
      if (flyers.length === 0 && store_code) {
        fetchFlyerData();
      }
    };
    window.addEventListener("focus", handleFocus);
    return () => window.removeEventListener("focus", handleFocus);
  }, [flyers?.length]);

  // Prepare sortOptions based on flyers data, including publication IDs
  const sortOptions = useMemo(() => {
    if (flyers?.length > 0) {
      return flyers.map((flyer: FlyerData) => {
        const validFrom = new Date(flyer.valid_from);
        const validTo = new Date(flyer.valid_to);
        const dateRange = formatDateRange(validFrom, validTo);
        const publicationId = extractPublicationId(flyer);

        return {
          value: dateRange,
          label: dateRange,
          publicationId,
          title: flyer.title || dateRange,
        };
      });
    } else {
      return [];
    }
  }, [flyers]);

  // Event From I Frame to Change the Selected Option in Dropdown
  useEffect(() => {
    const handleSelection = (newPublicationId: string) => {
      setApiLoaded(false);
      for (const option of sortOptions) {
        if (option.publicationId == newPublicationId) {
          setSelectedOption(option.value);
          setApiLoaded(true);
          break;
        }
      }
    };
    flyerEvents.on("flyerSelectionChanged", handleSelection);
    return () => {
      flyerEvents.off("flyerSelectionChanged", handleSelection);
    };
  }, [flyerEvents, sortOptions]);

  const extractContent = (htmlString: string | null) => {
    if (!htmlString || htmlString?.length === 0) return null;

    const tempDiv = document?.createElement('div');
    tempDiv.innerHTML = htmlString?.trim();

    const boldElement = tempDiv?.querySelector('b');
    const title = boldElement ? boldElement?.textContent : '';

    let description = tempDiv?.textContent;
    if (title && description) {
      description = description?.replace(title, '')?.trim();
    }

    description = description && description?.replace(/\s+/g, ' ')?.trim();
    return { title, description };
  }

  const flyersHeading = parseHtmlContent(aemData?.[":items"]?.["root"]?.[":items"]?.["container"]?.[":items"]?.["container"]?.[":items"]?.["columncontrol"]?.[":items"]?.["column-1"]?.[":items"]?.["text"]?.["text"]);

  return (
    <SiteContainer>
      <AEMBreadcrumb breadcrumb={breadcrumbData} data={aemData} />
      <Row>
        <Columns className="col-12">
          <Row>
            <Columns className="col-md-7 col-lg-8 col-12 !pr-0">
              {aemData?.[":items"]?.["root"]?.[":items"]?.["container"]?.[":items"]?.["container"]?.[":items"]?.["columncontrol"]?.[":items"]?.["column-1"]?.[":items"]?.["text"]?.["text"] &&
                <Text
                  as="h1"
                  id="start-of-content"
                  className="title text-3xl leading-[42px] font-extrabold mb-3 md:mb-2 font-sans"
                >
                  {flyersHeading?.title ?? ""}
                </Text>
              }
              {apiLoaded && (
                <Box
                  as="div"
                  className="flex gap-2 border-b md:border-0 pb-3 md:pb-0 border-grey300 lg:items-center items-start"
                >
                  <ImageWrapper
                    src={"/flyerloc.svg"}
                    width={16}
                    height={20}
                    className="lg:mt-0 mt-0.5 lg:mb-1"
                    alt="Flyer-Location"
                  />
                  <Box as="div" className="2lg:flex items-center">
                    <Box as="div" className="flex lg:mb-0 mb-1">
                      <Text
                        as="p"
                        className="text-xs 4xs:text-sm 2xs:text-body 2lg:text-body overflow-hidden max-w-[65%] whitespace-nowrap text-ellipsis md:whitespace-normal md:max-w-full md:overflow-auto"
                      >
                        {store_location}
                      </Text>

                      <Button
                        className="p-0 border-none text-xs 4xs:text-sm 2xs:text-body 2lg:text-body ml-2 underline font-bold cursor-pointer text-brandSecondary"
                        onClick={() => {
                          dispatch(setOtherStoreInfo({ isDropdownOpen: !isDropdownOpen }))
                        }}
                        aria-label="Change Store"
                        onKeyDown={(
                          e: React.KeyboardEvent<HTMLButtonElement>
                        ) => {
                          const { key } = e;
                          if (key === "Enter" || key === " ") {
                            e.preventDefault();
                            dispatch(setOtherStoreInfo({ isDropdownOpen: !isDropdownOpen }))
                          }
                          if (key === "Tab" && isDropdownOpen) {
                            e.preventDefault();
                            const focusTarget = document.querySelector(
                              "#voila-link"
                            ) as HTMLElement | null;
                            if (focusTarget) {
                              focusTarget.focus();
                            }
                          }
                        }}
                        tabIndex={0}
                        aria-expanded={isDropdownOpen}
                        ref={buttonRef}
                        variant="icon"
                      >
                        Change Store
                      </Button>
                    </Box>

                    {/* Always display the container */}
                    <Box
                      as="div"
                      className="block xs:flex items-center relative"
                      ref={dropdownRef}
                      onBlur={(e: any) => {
                        const currentTarget = e.currentTarget;
                        const relatedTarget = e.relatedTarget;
                        if (!relatedTarget) return;
                        if (!currentTarget?.contains(relatedTarget)) {
                          setIsOpen(false);
                        }
                      }}
                    >
                      <Text
                        as="span"
                        className="hidden 2lg:inline-block mx-2 text-xs 4xs:text-sm 2lg:text-body"
                      >
                        |
                      </Text>
                      {aemData?.[":items"]?.["root"]?.[":items"]?.["container"]?.[":items"]?.["container"]?.[":items"]?.["columncontrol"]?.[":items"]?.["column-1"]?.[":items"]?.["text"]?.["text"] &&
                        <Text
                          as="p"
                          className="whitespace-nowrap 3xs:whitespace-normal block lg:inline-block text-xs 4xs:text-sm 2xs:text-body 2lg:text-body"
                        >
                          {parseHtmlContent(aemData?.[":items"]?.["root"]?.[":items"]?.["container"]?.[":items"]?.["container"]?.[":items"]?.["columncontrol"]?.[":items"]?.["column-1"]?.[":items"]?.["text"]?.["text"])?.description ?? ""}
                        </Text>
                      }

                      {isGrid ? (
                        // Interactive dropdown in grid view only
                        <Text
                          as="span"
                          onClick={toggleDropdown}
                          onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === " ") {
                              e.preventDefault();
                              toggleDropdown(e as unknown as React.MouseEvent);
                            }
                            // Close dropdown on Escape
                            else if (e.key === "Escape" && isOpen) {
                              e.preventDefault();
                              setIsOpen(false);
                            }
                          }}
                          className="whitespace-nowrap 3xs:whitespace-normal decoration-1 4xs:text-sm text-xs 2xs:text-body xs:ml-2 flex items-center cursor-pointer underline font-bold text-brandSecondary"
                          tabIndex={0}
                          aria-expanded={isOpen}
                          aria-haspopup="listbox"
                          role="button"
                          aria-label={selectedOption}
                        >
                          <Text as="span">{selectedOption}</Text>
                          <span
                            className="icon-arrow text-brandBlack text-[8px] ml-[5px] inline-block transform transition-transform duration-200 w-[2em]"
                            style={{
                              transform: isOpen
                                ? "rotate(180deg)"
                                : "rotate(0deg)",
                            }}
                          ></span>

                          {isOpen && sortOptions?.length > 0 && (
                            <Box
                              as="div"
                              className="inline-table 2xs:block left-[-40px] 2xs:left-auto right-0 2xs:right-[-15px]  sm:right-auto 3xs:min-w-auto absolute z-10 bg-brandWhite border border-grey250 top-full shadow-modalshadow rounded-[12px] overflow-hidden py-2 3xs:min-w-auto w-full min-w-[250px] sm:min-w-[310px] lg:max-w-max flyerdrop-down"
                              onClick={(e: any) => e.stopPropagation()}
                              role="listbox"
                              aria-label={selectedOption}
                            >
                              {/* Updated radio options with keyboard support and publication ID */}
                              {sortOptions.map((option: any, index: number) => (
                                <Box
                                  key={option.value}
                                  as="div"
                                  className={`p-4 text-body 2xs:text-sm hover:bg-grey300 ${selectedOption === option.value
                                    ? "bg-grey300"
                                    : ""
                                    }`}
                                  tabIndex={0} // Make the item focusable
                                  onKeyDown={(e: any) => {
                                    // Handle Enter or Space key press
                                    if (e.key === "Enter" || e.key === " ") {
                                      e.preventDefault();
                                      handleSelection(
                                        e as unknown as SyntheticEvent,
                                        option.value,
                                        option.publicationId // Pass publicationId
                                      );
                                    }
                                    // Add arrow key navigation
                                    else if (
                                      e.key === "ArrowDown" &&
                                      index < sortOptions?.length - 1
                                    ) {
                                      e.preventDefault();
                                      const nextOption = document.querySelector(
                                        `[data-index="${index + 1}"]`
                                      ) as HTMLElement;
                                      if (nextOption) nextOption.focus();
                                    } else if (
                                      e.key === "ArrowUp" &&
                                      index > 0
                                    ) {
                                      e.preventDefault();
                                      const prevOption = document.querySelector(
                                        `[data-index="${index - 1}"]`
                                      ) as HTMLElement;
                                      if (prevOption) prevOption.focus();
                                    }
                                    // Close dropdown on Escape
                                    else if (e.key === "Escape") {
                                      setIsOpen(false);
                                      buttonRef.current?.focus();
                                    }
                                  }}
                                  onClick={
                                    (e: any) =>
                                      handleSelection(
                                        e,
                                        option.value,
                                        option.publicationId
                                      ) // Pass publicationId
                                  }
                                  data-index={index} // For keyboard navigation
                                  role="option"
                                  aria-selected={
                                    selectedOption === option.value
                                  }
                                >
                                  <label className="flex items-center cursor-pointer text-brandBlack text-body font-normal">
                                    <Radio
                                      name="sortOption"
                                      aria-label={
                                        selectedOption === option.value
                                          ? `Selected ${selectedOption}`
                                          : option.value
                                      }
                                      className="border-grey900 focus:ring-2 focus:grey900 min-w-[22px] [&:before]:border-grey900"
                                      checked={selectedOption === option.value}
                                      onChange={
                                        (event) =>
                                          handleSelection(
                                            event,
                                            option.value,
                                            option.publicationId
                                          ) // Pass publicationId
                                      }
                                    />
                                    <span className="ml-[10px] text-brandBlack">
                                      {option.value}
                                    </span>
                                  </label>
                                </Box>
                              ))}
                            </Box>
                          )}
                        </Text>
                      ) : (
                        // In non-grid view, always show ONLY the first date from the sortOptions
                        <Text
                          as="span"
                          className="whitespace-nowrap 3xs:whitespace-normal decoration-1 4xs:text-sm text-xs 2xs:text-body md:ml-2"
                          aria-label={selectedDate}
                        >
                          {selectedDate}
                        </Text>
                      )}
                    </Box>
                  </Box>
                </Box>
              )}
            </Columns>

            {userSession?.subscribed ? (
              <Columns
                className="col-md-5 col-lg-4 col-12 xl:text-right mt-3 md:mt-8 lg:mt-0 md:items-end md:justify-end md:flex"
                id="subscribe_weekly_flyer"
              >
                <Box className="flex justify-start md:justify-end items-start gap-2">
                  <Text
                    as="span"
                    className="icon-check text-white bg-brandPrimary w-[20px] h-[20px] min-w-[20px] min-h-[20px] rounded-full flex items-center justify-center pr-[2px] text-[8px]"
                  ></Text>
                  <Text as="span" className="text-body md:text-sm xl:text-body">
                    You are already subscribed to the Weekly Flyer.
                  </Text>
                </Box>
              </Columns>
            ) : (
              <Columns
                className="col-md-5 col-lg-4 col-12 md:text-right mt-3 md:mt-8 lg:mt-0 !pl-0"
                id="subscribe_weekly_flyer"
              >
                  <Text as="p" className="mb-1 xl:text-body text-[12px]">
                    <Text as="span" className="font-bold mr-1">
                      {extractContent(aemData?.[":items"]?.["root"]?.[":items"]?.["container"]?.[":items"]?.["container"]?.[":items"]?.["columncontrol"]?.[":items"]?.["column-2"]?.[":items"]?.["text"]?.["text"])?.title ?? ""}
                    </Text>
                    {extractContent(aemData?.[":items"]?.["root"]?.[":items"]?.["container"]?.[":items"]?.["container"]?.[":items"]?.["columncontrol"]?.[":items"]?.["column-2"]?.[":items"]?.["text"]?.["text"])?.description ?? ""}

                  </Text>
                <Button
                  variant="primary"
                  aria-label="Subscribe to Weekly Flyer"
                  className="font-normal border-[1px] !text-sm 2xs:!text-body gap-2 [&:hover>span]:text-brandSecondary !px-4 py-[10px]"
                  onClick={() => {
                    router.push("/subscription");
                  }}
                >
                  <Text
                    as="span"
                    className="icon-flyer max-w-5 w-5 text-[15px] text-brandWhite"
                  ></Text>
                  Subscribe to Weekly Flyer
                </Button>
              </Columns>
            )}
          </Row>
        </Columns>
      </Row>
      {invalidStore ? (
        <Box
          as="div"
          className="flex justify-center items-center flex-col py-8 min-h-[300px]"
        >
          <Text as="h1" className="font-bold text-5xl text-brandSecondary">
            Something went wrong!
          </Text>
          <Text as="p" className="font-normal text-lg  py-2 text-center">
            Invalid Store Code
          </Text>
        </Box>
      ) : (
        <FlyerTab
          headingParam={flyersHeading?.title}
          isGrid={isGrid}
          setIsGrid={setIsGrid}
          storeCode={storeCode}
          currentPublicationId={currentPublicationId || undefined}
          key={`flyer-tab-${store_code}`} // Add key prop to force remount on store change
          aemData={aemData}
        />
      )}
    </SiteContainer>
  );
}
