"use client";
import { Text } from "@dxp-feed/ui/Text";
import { Box } from "@dxp-feed/ui/Box";
import {
  useAppDispatch,
  useAppSelector,
  useEffect,
  useState,
} from "@/utils/hooks/reactUseCustomHooks";
import { SiteContainer } from "@/components/Container";
import BreadcrumbWrapper from "@/components/Breadcrumb";
import { getGrillingGuideLayout } from "@/utils/redux/grillingGuideLayuout/actions";
import ImageWrapper from "@/components/ImageWrapper";
import { AemHost, RecipeImage } from "@/utils/constant";
import GrillingGuideSingle from "../grillingguidesingle";
import { setUpdateSelectedCat } from "@/utils/redux/grillingGuideLayuout";
import Loader from "@/components/Loader";
import { RenderHTML } from "@/helpers/ServerFuncytions";

const breadcrumb = [
  { text: "Home", href: "/" },
  { text: "Grilling guide", href: null },
];

type CategoryTypes = {
  selectedCategory: string | null;
  openPage: boolean;
};

const GrillingCategories: React.FC = () => {
  const dispatch = useAppDispatch();
  const { layout, isLoading } = useAppSelector(
    (state) => state.getGrillingGuideLayoutSlice
  );
  const [categoryStates, setCategoryStates] = useState<CategoryTypes>({
    selectedCategory: null,
    openPage: false,
  });

  useEffect(() => {
    void dispatch(getGrillingGuideLayout());
  }, [dispatch]);

  const handleBackToCategory = () => {
    setCategoryStates({
      ...categoryStates,
      selectedCategory: null,
      openPage: false,
    });
  };

  const handleOpenPage = (sub: any) => {
    setCategoryStates({ ...categoryStates, openPage: true });
    dispatch(setUpdateSelectedCat(sub?.label));
  };

  if (isLoading) {
    return (
      <Box className="min-h-[50vh] flex items-center justify-center">
        <Loader />
      </Box>
    );
  }
  return (
    <Box>
      <SiteContainer>
        <BreadcrumbWrapper breadcrumbList={breadcrumb} />
        {!categoryStates?.openPage && (
          <Text
            as="h1"
            className="text-2xl xs:text-3xl font-sans text-brandBlack text-left  mt-0 lgs:mt-6"
          >
            {layout?.title}
          </Text>
        )}

        {!categoryStates?.selectedCategory && (
          <Text
            as="h2"
            className="text-2xl xs:text-3xl  font-sans text-brandBlack text-center pt-6 lgs:pt-16"
          >
            {layout?.heading}
          </Text>
        )}
        {categoryStates?.selectedCategory ? (
          <Box
            as="div"
            className="mt-6 cursor-pointer text-neutral-900 underline"
            onClick={handleBackToCategory}
          >
            <Text
              as="span"
              className="demo-icon icon-prev-arrow text-body text-neutral-900"
            ></Text>
            {layout?.backtogrilling}
          </Box>
        ) : (
          ""
        )}
      </SiteContainer>

      {categoryStates?.openPage ? (
        <GrillingGuideSingle category={categoryStates} props={layout} />
      ) : (
        <SiteContainer>
          <Box as="div" className="flex flex-col md:pb-12 pb-6 w-full">
            <Box
              as="div"
              className="pt-4 flex items-center justify-center flex-col text-center max-w-[740px] m-auto"
            >
              {categoryStates?.selectedCategory && (
                <Text
                  as="h2"
                  className="text-2xl xs:text-3xl font-sans text-brandBlack mb-4"
                >
                  {layout?.subPageHeading}
                </Text>
              )}
              <Box
                as="div"
                className="text-body text-brandBlack mb-4 [&>p]:text-body [&>p]:text-brandBlack"
              >{RenderHTML(layout?.description)}</Box>
            </Box>
            <Box
              as="div"
              className="flex flex-col w-full  flex-wrap 2lg:flex-nowrap"
            >
              {/* Show categories only if no category is selected */}
              {!categoryStates?.selectedCategory ? (
                <Box className="flex flex-wrap gap-6 mt-6 justify-center items-stretch justify-items-center">
                  {layout?.categorieslist?.map((category: any, key: number) => (
                    <Box
                      key={key + ""}
                      as="div"
                      onClick={() =>
                        setCategoryStates({
                          ...categoryStates,
                          selectedCategory: category?.label,
                        })
                      }
                      className="w-full flex flex-1 items-start justify-center bg-grey100 cursor-pointer text-center p-8 rounded-[12px]"
                    >
                      <Box
                        key={category.name}
                        className="px-4 py-2 flex flex-col gap-6 items-center justify-center lg:flex-[0,0,20%]"
                      >
                        <Box
                          as="div"
                          className="flex items-center justify-center h-[105px] w-[105px] rounded-full bg-brandPrimary"
                        >
                          {category?.image && (
                            <ImageWrapper
                              src={AemHost + category?.image}
                              alt={category?.label}
                              width={55}
                              height={55}
                            />
                          )}
                        </Box>
                        <Text
                          as="h3"
                          className="font-sans text-2xl lg:text-xl 4xl:text-2xl"
                        >
                          {" "}
                          {category?.label}
                        </Text>
                      </Box>
                    </Box>
                  ))}
                </Box>
              ) : (
                // Show subcategories when a category is selected
                <Box className=" mt-6">
                  <Box className="flex justify-content-center gap-6  mx-auto w-full  flex-wrap 2lg:flex-nowrap">
                    {layout?.categorieslist
                      .find(
                        (cat: any) =>
                          cat?.label === categoryStates?.selectedCategory
                      )
                      ?.subLinks.map((sub: any, index: number) => (
                        <Box
                          key={index}
                          as="div"
                          onClick={() => handleOpenPage(sub)}
                          className=" lg:max-w-[calc(33%-20px)] md:max-w-[calc(50%-20px)] mx-auto  w-full flex-1 flex items-start justify-center bg-grey100 cursor-pointer text-center p-8 rounded-[12px]"
                        >
                          <Box className="px-4 py-2 flex flex-col gap-6 items-center justify-center">
                            <Box
                              as="div"
                              className="flex items-center justify-center h-[105px] w-[105px] rounded-full bg-brandPrimary"
                            >
                              {sub?.image && (
                                <ImageWrapper
                                  src={RecipeImage + sub?.image}
                                  alt={sub?.label}
                                  width={55}
                                  height={55}
                                />
                              )}
                            </Box>
                            <Text
                              as="h3"
                              className="font-sans text-2xl lg:text-xl 4xl:text-2xl"
                            >
                              {sub?.label}
                            </Text>
                          </Box>
                        </Box>
                      ))}
                  </Box>
                </Box>
              )}
            </Box>
          </Box>
        </SiteContainer>
      )}
    </Box>
  );
};

export default GrillingCategories;
