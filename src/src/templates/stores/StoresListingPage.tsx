"use client";
import { Text, Row, Columns } from "@dxp-feed/ui";
import BreadcrumbWrapper from "@/components/Breadcrumb";
import { SiteContainer } from "@/components/Container";
import { useEffect, useState, useRef } from "@/utils/hooks/reactUseCustomHooks";
import { getGeolocation } from "@dxp-feed/store-locator";
import {
  getFromLocalStorage,
  saveToLocalStorage,
  setStoreCookies,
} from "@/helpers/storageHelper";
import { handleScrollPagination } from "@/helpers/changePageIndexHelper";
import { useSelector, useDispatch } from "react-redux";
import {
  setListStore,
  resetListStore,
  setSelectedStore,
  IListStores,
  setPageIndex,
} from "@/utils/redux/storeLocator";
import { RootState } from "@/utils/redux/store";
import {
  getLocationSuggestions,
  PlaceSuggestion,
  useDebounce,
  handleGeolocationError,
  constructAllFilterQuery,
  getPlaceDetails,
  formatProvinceFullNames,
} from "@/helpers/storeLocatorHelper";
import StoreSearch from "@/templates/stores/StoreSearch";
import StoreFilters from "@/templates/stores/StoreFilters";
import StoresNearYou from "@/templates/stores/StoresNearYou";
import { ILocationSuggestion } from "@/utils/types/storeLocator";
import { ALGOLIA_INDEXES } from "@/services/algolia/config";
import { algolia } from "@/services/algolia";
import { setCookie } from "cookies-next";
import { ALGOLIA_ANALYTICS_TAGS } from "@/utils/constant";

export default function StoresListingPageTemplate() {
  const dispatch = useDispatch();

  const [loading, setLoading] = useState<boolean>(false);
  const [listLoading, setListLoading] = useState<boolean>(false);
  const [geolocationError, setGeolocationError] = useState<string | null>(null);
  const scrollRef = useRef<HTMLUListElement | null>(null);
  const listStores = useSelector((state: RootState) => state.listStore.data);
  const selectedStore = useSelector(
    (state: RootState) => state.selectedStore.data as IListStores
  );
  const [suggestionOpen, setSuggestionOpen] = useState<boolean>(false);
  const [suggestedLocations, setSuggestedLocations] = useState<
    PlaceSuggestion[]
  >([]);
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [selectedLocation, setSelectedLocation] =
    useState<PlaceSuggestion | null>(null);
  const [bannerCheck, setBannerCheck] = useState<string[]>([]);
  const [departmentCheck, setDepartmentCheck] = useState<string[]>([]);
  const [priovinceCheck, setPriovinceCheck] = useState<string[]>([]);
  const [pageIndexStatus, setPageIndexStatus] = useState<boolean>(false);
  const [suggestionsLoading, setSuggestionLoading] = useState(false);
  const [departmentTypes, setDepartmentTypes] = useState<string[]>([]);
  const [addressProvince, setAddressProvince] = useState<any>([]);
  const pageIndex = useSelector(
    (state: RootState) => state.listStore.pageIndex
  );
  const [seletedPlaceId, setSeletedPlaceId] = useState<string | null>(null);

  const breadcrumb = [
    { text: "Home", href: "/", ariaLabel: "Go to Home" },
    {
      text: "Store Locator",
      href: null,
      ariaLabel: "Current page: Store Locator",
    },
  ];

  useEffect(() => {
    setLoading(true); // Set loading state to true
    const cleanup = handleScrollPagination({
      scrollRef,
      dispatch,
      pageIndex,
      setPageIndexStatus,
    });
    // Reset triggeredOnce flag when pageIndexStatus changes
    return () => {
      cleanup();
    };
  }, [dispatch, pageIndex, scrollRef, pageIndexStatus]);

  /**
   * Debounced function to fetch location suggestions based on user input.
   * @param locationName
   */
  const debouncedSearch = useDebounce(
    async (locationName: string): Promise<void> => {
      if (!locationName || locationName.trim().length < 3) {
        // Clear suggestions if input is empty or less than 3 characters
        setSuggestedLocations([]);
        setSuggestionOpen(false);
        return;
      }
      try {
        setSuggestionLoading(true);
        const locations = await getLocationSuggestions(locationName);
        setSuggestionOpen(true);
        setSuggestedLocations(locations as ILocationSuggestion[]); // Update suggestions
      } catch (error) {
        console.error("Error fetching location suggestions:", error);
        setSuggestedLocations([]);
      } finally {
        setSuggestionLoading(false);
      }
    },
    400 // Debounce delay in milliseconds
  );

  const mapProvinceNamesToValues = (
    provinceList: { optionval: string; optionname: string }[],
    priovinceCheck: string[]
  ): string[] => {
    return provinceList
      .filter(
        (province) =>
          priovinceCheck.includes(province.optionname) ||
          priovinceCheck.includes(province.optionval)
      )
      .map((province) => province.optionval);
  };

  /**
   * Fetches stores data based on the user's geolocation or provided parameters.
   * @param {object} params
   * @returns {Promise<void>} Resolves when store data is fetched and processed.
   */
  const fetchStoreData = async (params = {} as any) => {
    try {
      const userLocation = getFromLocalStorage("userLocation") as {
        latitude: number;
        longitude: number;
      };
      const storedStore = getFromLocalStorage("store") as IListStores;
      const data = await algolia.storeSearchByLatLng({
        lat:
          params.lat ||
          selectedLocation?.latitude ||
          parseFloat(storedStore?._geoloc?.lat) ||
          userLocation?.latitude ||
          0,
        lng:
          params.lng ||
          selectedLocation?.longitude ||
          parseFloat(storedStore?._geoloc?.lng) ||
          userLocation?.longitude ||
          0,
        query: params.query || "",
        indexName: ALGOLIA_INDEXES.STORES.PRIMARY_INDEX,
        hitsPerPage: params.hitsPerPage || 10,
        page: params.page || pageIndex,
        filters: constructAllFilterQuery(
          bannerCheck,
          departmentCheck,
          mapProvinceNamesToValues(addressProvince, priovinceCheck)
        ),
        facets: ["departments.type", "address.province"],
        analyticsTags: ALGOLIA_ANALYTICS_TAGS,
      });
      const fetchedStores: IListStores[] = (data?.hits as IListStores[]) || [];

      if (!addressProvince.length) {
        const addressProvinces: string[] = Object.keys(
          data?.facets?.["address.province"] ?? []
        );
        const formattedProvince = formatProvinceFullNames(addressProvinces);
        setAddressProvince(formattedProvince);
      }

      if (!departmentTypes.length) {
        const departmentType: string[] = Object.keys(
          data?.facets?.["departments.type"] ?? []
        ).filter((item: any) => item !== "undefined");
        setDepartmentTypes(departmentType);
      }

      if (storedStore) {
        // Combine the current list of stores with the fetched stores
        const combinedArr = [...listStores, ...fetchedStores];

        // Ensure uniqueness based on storeNumber
        const uniqueStores = combinedArr.filter(
          (value, index, self) =>
            index === self.findIndex((t) => t.storeNumber === value.storeNumber)
        );

        // Move storedStore to the top if it exists in the uniqueStores array
        const sortedStores = [
          ...uniqueStores.filter(
            (store) => store.storeNumber === storedStore.storeNumber
          ),
          ...uniqueStores.filter(
            (store) => store.storeNumber !== storedStore.storeNumber
          ),
        ];

        // Dispatch the updated store list
        dispatch(setListStore(sortedStores));
      } else {
        dispatch(setListStore(fetchedStores));
      }

      // if (!storedStore && fetchedStores.length > 0) {
      //   const firstStore = fetchedStores[0];
      //   saveToLocalStorage("store", firstStore);
      //   // saveToLocalStorage("storeRegion", firstStore?.region?.[0]);
      //   dispatch(setSelectedStore(firstStore));
      // }
      // setLoading(false);
    } catch (error) {
      setGeolocationError("Failed to fetch store data");
      console.log("Failed !!", error);
    } finally {
      setLoading(false);
      setListLoading(false);
    }
  };
  /**
   * Fetches the user's geolocation and store data.
   * If geolocation is already handled, it fetches store data directly.
   * If not, it fetches geolocation data and then store data based on the location.
   * Handles geolocation errors by falling back to fetching a single store.
   */
  useEffect(() => {
    const fetchLocation = async () => {
      const handleGeolocationError = async (err: unknown) => {
        if (isErrorWithCode(err)) {
          if (err.code === 1) {
            await fetchStoreData();
            setGeolocationError(null);
          } else {
            setGeolocationError("Failed to fetch geolocation");
          }
        } else if (err instanceof Error) {
          setGeolocationError(err.message ?? "An unknown error occurred");
        } else {
          setGeolocationError("An unknown error occurred");
        }
      };

      const isErrorWithCode = (error: unknown): error is { code: number } =>
        typeof error === "object" && error !== null && "code" in error;

      const handleGeolocationSuccess = async (data: unknown) => {
        saveToLocalStorage("geolocationHandled", "true");
        saveToLocalStorage("userLocation", data);
        await fetchStoreData();
        setGeolocationError(null);
      };

      const geolocationHandled = getFromLocalStorage(
        "geolocationHandled"
      ) as boolean;
      if (geolocationHandled) {
        await fetchStoreData();
        return;
      }

      try {
        const data = await getGeolocation();
        await handleGeolocationSuccess(data);
      } catch (err: unknown) {
        await handleGeolocationError(err);
      }
    };

    void fetchLocation();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    bannerCheck,
    departmentCheck,
    priovinceCheck,
    pageIndexStatus,
    selectedStore,
  ]);

  // Rendering the error message
  if (geolocationError) {
    return <div>{geolocationError}</div>;
  }
  //handle store data by user location
  const getStoresDataByMyLocation = async (
    params = {
      lat: 0,
      lng: 0,
      query: "",
      page: 0,
      hitsPerPage: 10,
    }
  ) => {
    try {
      const data = await algolia.storeSearchByLatLng({
        lat: params.lat || 0,
        lng: params.lng || 0,
        query: params.query,
        indexName: ALGOLIA_INDEXES.STORES.PRIMARY_INDEX,
        hitsPerPage: params.hitsPerPage,
        page: params.page,
        filters: constructAllFilterQuery(
          bannerCheck,
          departmentCheck,
          priovinceCheck
        ),
        facets: ["departments.type", "address.province"],
        analyticsTags: ALGOLIA_ANALYTICS_TAGS,
        // facetFilters: ["ON"],
      });

      const fetchedStores: IListStores[] = (data?.hits as IListStores[]) || [];
      const storedStore = getFromLocalStorage("store") as IListStores;

      if (storedStore?.storeNumber) {
        // Check if storedStore exists in fetchedStores, and place it at the top
        const storeIndex = fetchedStores.findIndex(
          (store: IListStores) => store.storeNumber === storedStore.storeNumber
        );

        let reorderedStores = fetchedStores;

        if (storeIndex !== -1) {
          // If storedStore exists, remove it and place it at the top
          const [store] = fetchedStores.splice(storeIndex, 1);
          reorderedStores = [store, ...fetchedStores];
        }

        // Ensure uniqueness based on storeNumber
        const uniqueStores = reorderedStores.filter(
          (value, index, self) =>
            index === self.findIndex((t) => t.storeNumber === value.storeNumber)
        );

        // Dispatch the unique list of stores
        dispatch(setListStore(uniqueStores));
      } else {
        // If there's no storedStore, dispatch fetchedStores directly
        dispatch(setListStore(fetchedStores));
      }

      // if (!storedStore?.storeNumber && fetchedStores?.length > 0) {
      //   const firstStore = fetchedStores[0];
      //   saveToLocalStorage("store", firstStore);
      //   // saveToLocalStorage("storeRegion", firstStore?.region?.[0]);
      //   dispatch(setSelectedStore(firstStore));
      // }
    } catch (error) {
      setGeolocationError("Failed to fetch store data");
      console.log("Failed !!", error);
    } finally {
      setLoading(false);
      setListLoading(false);
    }
  };

  /**
   * Handles the selection of a store by updating localStorage and state.
   * @param {number} storeNumber
   * @returns {void}
   */
  const handleStoreSelection = (storeNumber: number): void => {
    const selectedStore = listStores.find(
      (store) => store.storeNumber === storeNumber
    );
    if (selectedStore) {
      saveToLocalStorage("store", selectedStore);
      saveToLocalStorage("storeRegion", selectedStore?.region?.[0]);
      setStoreCookies(selectedStore?.storeNumber, selectedStore?.region?.[0]);
      setCookie("province", selectedStore?.address?.province);
      //filter selected values and assign it as priority 0th index of the array
      const updatedStoresData = [
        selectedStore,
        ...listStores.filter((store) => store.storeNumber !== storeNumber),
      ];

      dispatch(setListStore(updatedStoresData));
      dispatch(setSelectedStore(selectedStore));
    }
  };

  /**
   * Handles the input change event for the search box.
   * Updates the search term and triggers the debounced search.
   * @param e - The change event triggered on input.
   */
  const handleSuggestionSearch = (
    e: React.ChangeEvent<HTMLInputElement>
  ): void => {
    const locationName = e.target.value;
    setSearchTerm(locationName);
    // Close suggestions if input is empty
    //when user clears the input field and if the input is empty
    if (!locationName.trim()) {
      setSuggestionOpen(false);
      setSelectedLocation(null);
    }
    debouncedSearch(locationName);
  };

  /**
   * Handles the selection of a suggested location from the dropdown.
   * Updates the selected location and closes the suggestion dropdown.
   * @param location - The selected location object from suggestions.
   */
  const handleSuggestedStoreSelection = (location: PlaceSuggestion): void => {
    setSearchTerm(location.description);
    setSelectedLocation(location);
    setSuggestionOpen(false); // Close the suggestion dropdown
    setSeletedPlaceId(location?.place_id); //setting place id for use for hit location data
  };

  //handle clear the selected location
  const handleClearSelectedLocation = () => {
    setSearchTerm("");
    setSelectedLocation(null);
    setSuggestionOpen(false);
  };

  /**
   * Handles the action to fetch store data for the selected location.
   * Uses latitude and longitude from the selected location to fetch store details.
   */
  const handleSelectLocation = async (): Promise<void> => {
    try {
      setListLoading(true);
      const selectedPlaceCoords = await getPlaceDetails(seletedPlaceId as any);
      //merging  location daata like desc and lace with location lat long
      const newSelectedLocationObject = {
        ...selectedLocation,
        ...selectedPlaceCoords,
      };
      setSelectedLocation(newSelectedLocationObject as any);
      if (selectedLocation) {
        const params = {
          lat: selectedPlaceCoords?.latitude,
          lng: selectedPlaceCoords?.longitude,
          query: "",
          page: 0,
          hitsPerPage: 10,
        };
        dispatch(setListStore([])); // Clear the list of stores before fetching new data
        await getStoresDataByMyLocation(params);
        dispatch(setPageIndex(0));
      }
    } catch (error) {
      console.log("Error while selecting location:", error);
    } finally {
      setListLoading(false);
    }
  };
  /**
   * Fetches store data using the user's current location.
   * @returns {void} No return value.
   */
  const handleFindByMyLocation = async (): Promise<void> => {
    try {
      setListLoading(true);
      const data = await getGeolocation(); //getting user location
      saveToLocalStorage("geolocationHandled", "true");
      saveToLocalStorage("userLocation", data);
      const params = {
        lat: data.latitude,
        lng: data.longitude,
        query: "",
        page: 0,
        hitsPerPage: 10,
        filters: constructAllFilterQuery(
          bannerCheck,
          departmentCheck,
          priovinceCheck
        ),
      };
      dispatch(resetListStore());
      await getStoresDataByMyLocation(params);
      setSearchTerm("");
      setSelectedLocation(null);
      dispatch(setPageIndex(0));
    } catch (error) {
      if (error instanceof GeolocationPositionError) {
        handleGeolocationError(error);
      } else {
        console.error("Error fetching location:", error);
      }
    } finally {
      setListLoading(false);
    }
  };

  return (
    <>
      <SiteContainer>
        <Row>
          <Columns className="col-12">
            <BreadcrumbWrapper breadcrumbList={breadcrumb} />
          </Columns>
          <Columns className="col-12 pt-4 lgs:pb-6 pb-4">
            <Text
              as="h1"
              className="lgs:text-center text-3xl font-sans"
              id="storeLocator-header"
            >
              Store locator
            </Text>
            <StoreSearch
              searchTerm={searchTerm}
              suggestionOpen={suggestionOpen}
              suggestedLocations={suggestedLocations}
              suggestionsLoading={suggestionsLoading}
              setSearchTerm={setSearchTerm}
              setSuggestionOpen={setSuggestionOpen}
              selectedLocation={selectedLocation}
              handleSuggestionSearch={handleSuggestionSearch}
              handleSelectLocation={handleSelectLocation}
              handleSuggestedStoreSelection={handleSuggestedStoreSelection}
              handleFindByMyLocation={handleFindByMyLocation}
              handleClearSelectedLocation={handleClearSelectedLocation}
            />
            <StoreFilters
              bannerCheck={bannerCheck}
              setBannerCheck={setBannerCheck}
              departmentCheck={departmentCheck}
              priovinceCheck={priovinceCheck}
              setDepartmentCheck={setDepartmentCheck}
              setPriovinceCheck={setPriovinceCheck}
              setListLoading={setListLoading}
              addressProvince={addressProvince}
              departmentTypes={departmentTypes}
            />
          </Columns>
        </Row>
      </SiteContainer>
      <StoresNearYou
        listStores={listStores}
        selectedStore={selectedStore}
        loading={loading}
        listLoading={listLoading}
        scrollRef={scrollRef}
        handleStoreSelection={handleStoreSelection}
      />
    </>
  );
}
