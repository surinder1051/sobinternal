"use client";
import { Text, Row, Columns, Box } from "@dxp-feed/ui";
import {
  useAppDispatch,
  useAppSelector,
  useCallback,
  useEffect,
  useState,
} from "@/utils/hooks/reactUseCustomHooks";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { setPagecount } from "@/utils/redux/common/pagination";
// import { getAemData } from "@/utils/redux/productsListing/aemContentSlice/actions";
import {
  CLEAR_ALL_PRODUCT_ATTRIBUTES,
  PRODUCT_FILTERS,
} from "@/utils/constant";
import { clearFilters, setOriginalCategory, setOriginalSubCategory, setSubcategory } from "@/utils/redux/productsListing";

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
  disclaimerData?: any;
}

const Category = ({
  text,
  isSearchPage = false,
  searchQuery = "",
  disclaimerData,
}: ProductListingProps) => {
  const { subcategory } = useAppSelector((state) => state.productsSlice);
  const dispatch = useAppDispatch();
  const [isFilterVisible, setIsFilterVisible] = useState(false);
  const [isCatVisible, setIsCatVisible] = useState(false);
  const [isSortVisible, setIsSortVisible] = useState(false);
  const [isInitialized, setIsInitialized] = useState(false);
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

  const params = useParams();
  const initialCategory = decodeCategoryFromURL(params.category as string);

  // const initialCategory = decodeURIComponent(params.category as string);
  const searchParams = useSearchParams();
  const brand = decodeCategoryFromURL(searchParams.get("brand")||"");
  const from = searchParams.get("from");
  const breadCrumb = [
    { href: "/", text: "Home" },
    from
    ? { href: "/panache", text: "Panache" }
    : { href: "/products", text: "Products" },
    { href: "", text: `${initialCategory}` },
  ];

  useEffect(() => {
    if (isFilterVisible || isSortVisible || isCatVisible) {
      document.body.classList.add("noScroll");
    } else {
      document.body.classList.remove("noScroll");
    }
    return () => {
      document.body.classList.remove("noScroll");
    };
  }, [isFilterVisible || isSortVisible, isCatVisible]);

  const { storeID, storeRegion } = useStoreDetails();
  const router = useRouter();

  useEffect(() => {
    dispatch(setSubcategory(initialCategory));
    dispatch(setPagecount(15));
    // void dispatch(getAemData());
    if (disclaimerData) {
      dispatch(setProductAemData(disclaimerData));
    }
    setIsInitialized(true);
    dispatch(clearFilters());
  }, [dispatch]);

  useEffect(() => {
    if (!isInitialized) return;
    if (subcategory !== initialCategory) {
      if (subcategory == "All products") {
        dispatch(setCurrentPage(`/products`));
        router.push(`/products`);
      } else {
        dispatch(
          setCurrentPage(
            brand
              ? `/products/category/${initialCategory}/${subcategory}?brand=${brand}`
              : `/products/category/${initialCategory}/${subcategory}`
          )
        );
        
        dispatch(setOriginalCategory(initialCategory));
        dispatch(setOriginalSubCategory(subcategory));

        const formattedInitialCategory = formatCategoryPartForURL(initialCategory);
        const formattedSubCategory = formatCategoryPartForURL(subcategory);
        router.push(
          brand
            ? `/products/category/${formattedInitialCategory}/${formattedSubCategory}?brand=${formatCategoryPartForURL(brand)}`
            : `/products/category/${formattedInitialCategory}/${formattedSubCategory}`
        );
      }
      setClicked(true);
    }
  }, [subcategory]);

  const filters = `${getAlcoholStoreFilter(storeID, storeRegion, brand)} AND hierarchicalCategories.lvl0:"${initialCategory}"`;
  // const optionalFilters = getOptionalFilters(cartList);

  return storeID && isInitialized && !clicked && !aemLoading ? (
    <>
      <Text as="h1" className="sr-only" role="contentinfo">
        Products
      </Text>
      <SideBarTemplate
        breadcrumbList={breadCrumb}
        isUlVisible={isFilterVisible}
        isCatVisible={isCatVisible}
        closeCat={() => setIsCatVisible(false)}
        filterData={PRODUCT_FILTERS}
        closeUl={() => setIsFilterVisible(false)}
        isSortVisible={isSortVisible}
        closeSort={closeSortHandler}
        isSearchPage={isSearchPage}
        type="products"
        clearFilterAttributes={CLEAR_ALL_PRODUCT_ATTRIBUTES}
        filters={filters}
        selectedCategory={`${initialCategory}`}
        pagePath="products"
        // optionalFilters={optionalFilters}
        initialCategory={initialCategory}
      >
        <Box as="div">
          <Box as="div" className="productMain">
            <Row>
              <Columns className="col-12 col-sm-12 col-lg-12 col-xl-12">
                <Box as="div">
                  <ProductGrid
                    isSearchPage={isSearchPage}
                    searchQuery={searchQuery}
                    toggleFilter={toggleFilter}
                    toggleCategory={toggleCategory}
                    toggleSort={toggleSort}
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

export default Category;
