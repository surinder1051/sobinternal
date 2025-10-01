"use client";
import { Text, Row, Columns, Box } from "@dxp-feed/ui";
import {
  useAppDispatch,
  useAppSelector,
  useCallback,
  useEffect,
  useState,
} from "@/utils/hooks/reactUseCustomHooks";
import { useParams, useRouter } from "next/navigation";
import { setPagecount } from "@/utils/redux/common/pagination";
// import { getAemData } from "@/utils/redux/productsListing/aemContentSlice/actions";
import {
  CLEAR_ALL_PRODUCT_ATTRIBUTES,
  PRODUCT_FILTERS,
} from "@/utils/constant";
import { clearFilters, setSubcategory } from "@/utils/redux/productsListing";

import { useStoreDetails } from "@/utils/hooks/useStoreDetails";
import SideBarTemplate from "@/templates/algolia/SideBarTemplate";
import { ProductGrid } from "@/templates/products/_components/ProductGrid";
import { setCurrentPage } from "@/utils/redux/ads";
import Loader from "@/components/Loader";
import {
  decodeCategoryFromURL,
  formatCategoryPartForURL,
  getAlcoholStoreFilter,
  // getOptionalFilters,
} from "@/helpers/productsFilterHelper";
import { setProductAemData } from "@/utils/redux/productsListing/aemContentSlice";

interface ProductListingProps {
  text?: string;
  isSearchPage?: boolean;
  searchQuery?: string;
  brand?: string;
  disclaimerData?: object;
}

const Brand = ({
  isSearchPage = false,
  brand = "",
  disclaimerData,
}: ProductListingProps) => {
  const router = useRouter();
  const { subcategory } = useAppSelector((state) => state.productsSlice);
  const dispatch = useAppDispatch();
  const [isFilterVisible, setIsFilterVisible] = useState(false);
  const [isCatVisible, setIsCatVisible] = useState(false);
  const [isSortVisible, setIsSortVisible] = useState(false);
  const [isFirstRender, setIsFirstRender] = useState(true);
  const [clicked, setClicked] = useState(false);

  const cartList: Record<string, any> = useAppSelector(
    (state) => state?.cartProductSlice
  );
  const { isLoading: aemLoading } = useAppSelector(
    (state) => state.getProductAemDataSlice
  );

  const toggleFilter = useCallback(
    () => setIsFilterVisible((prev) => !prev),
    []
  );
  const toggleCategory = () => setIsCatVisible((prev) => !prev);
  const toggleSort = () => setIsSortVisible((prev) => !prev);

  const closeSortHandler = useCallback(() => {
    setIsSortVisible(false);
  }, [setIsSortVisible]);

  useEffect(() => {
    if (isFilterVisible || isSortVisible || isCatVisible) {
      document.body.classList.add("noScroll");
    } else {
      document.body.classList.remove("noScroll");
    }
    return () => {
      document.body.classList.remove("noScroll");
    };
  }, [isFilterVisible, isSortVisible, isCatVisible]);

  const params = useParams();
  const searchBrand = brand
    ? brand
    : decodeCategoryFromURL(params.brand as string);

  const breadCrumb = [
    { href: "/", text: "Home" },
    { href: "/products", text: "Products" },
    { href: "", text: `${searchBrand}` },
  ];
  const { storeID, storeRegion } = useStoreDetails();

  useEffect(() => {
    dispatch(setSubcategory(searchBrand));
    dispatch(setPagecount(15));
    // void dispatch(getAemData());
    if (disclaimerData) {
      dispatch(setProductAemData(disclaimerData));
    }
    dispatch(clearFilters());
  }, [dispatch]);

  useEffect(() => {
    if (isFirstRender) {
      setIsFirstRender(false);
      return;
    }
    if (subcategory != searchBrand) {
      dispatch(
        setCurrentPage(`/products/category/${subcategory}&brand=${searchBrand}&from=${brand}`)
      );
      router.push(
        `/products/category/${formatCategoryPartForURL(subcategory)}?brand=${formatCategoryPartForURL(searchBrand)}&from=${brand}`
      );
      setClicked(true);
    }
  }, [subcategory]);

  const filteredProductFilters = PRODUCT_FILTERS.filter(
    (filter) => filter.attribute !== "brand"
  );

  const filters = getAlcoholStoreFilter(storeID, storeRegion, searchBrand);
  // const optionalFilters = getOptionalFilters(cartList);

  return storeID && !clicked && !aemLoading ? (
    <>
      <Text as="h1" className="sr-only" role="contentinfo">
        Products
      </Text>
      <SideBarTemplate
        breadcrumbList={breadCrumb}
        isUlVisible={isFilterVisible}
        isCatVisible={isCatVisible}
        closeCat={() => setIsCatVisible(false)}
        filterData={filteredProductFilters}
        closeUl={() => setIsFilterVisible(false)}
        isSortVisible={isSortVisible}
        closeSort={closeSortHandler}
        isSearchPage={isSearchPage}
        type="products"
        clearFilterAttributes={CLEAR_ALL_PRODUCT_ATTRIBUTES}
        filters={filters}
        isBrandPage={brand}
        pagePath="products"
        // optionalFilters={optionalFilters}
      >
        <Box as="div">
          <Box as="div" className="productMain">
            <Row>
              <Columns className="col-12 col-sm-12 col-lg-12 col-xl-12">
                <Box as="div">
                  <ProductGrid
                    isSearchPage={isSearchPage}
                    toggleFilter={toggleFilter}
                    toggleCategory={toggleCategory}
                    toggleSort={toggleSort}
                    isBrandPage={true}
                  />
                </Box>
              </Columns>
            </Row>
          </Box>
        </Box>
      </SideBarTemplate>
    </>
  ) : (
    <Loader className="w-full min-h-[300px] h-full inset-0 bg-[#fff] bg-opacity-70 z-[9999] flex items-center justify-center" />
  );
};

export default Brand;
