import React, { useEffect, useState } from "react";
import { Box } from "@dxp-feed/ui/Box";
import { SiteContainer } from "@/components/Container";
import { Text } from "@dxp-feed/ui/Text";
import {
  useAppDispatch,
  useAppSelector,
} from "@/utils/hooks/reactUseCustomHooks";
import { setUpdateSelectedCat } from "@/utils/redux/grillingGuideLayuout";

const GrillingGuideContenDescp: React.FC<any> = ({ category, props }) => {
  const [filterCat, setFilterCat] = useState<any>();
  const { selectedCat } = useAppSelector(
    (state) => state.getGrillingGuideLayoutSlice
  );
  const dispatch = useAppDispatch();

  useEffect(() => {
    handleFilterLinks();
  }, [selectedCat]);

  const handleFilterLinks = () => {
    const filterCategory = props?.categorieslist?.find(
      (cat: any) => cat?.label === category?.selectedCategory
    );
    const filterSubCat = filterCategory?.subLinks?.filter(
      (cat: any) => cat?.label !== selectedCat
    );
    setFilterCat(filterSubCat);
  };

  const handleChangeCat = (cat: any) => {
    dispatch(setUpdateSelectedCat(cat));
  };

  return (
    <SiteContainer>
      <Box as="div" className="max-w-[1196px] w-full m-auto">
        {filterCat?.length !== 0 && (
          <Box className="p-6 md:p-8 bg-grey100 lgs:my-8 my-6">
            <Text as="h2" className="text-xl 2xs:text-2xl font-sans mb-4">
              {
                props?.categorieslist?.[0]?.subLinks?.[0]?.grillingGuideDetails
                  ?.jumptotext
              }
            </Text>
            {filterCat?.map((item: any, index: any) => (
              <Text
                onClick={() => handleChangeCat(item?.label)}
                key={index + "WW"}
                className="font-body w-full 2xs:w-auto max-w-max text-brandSecondary flex gap-2 cursor-pointer"
              >
                <Text
                  as="span"
                  className="text-body underline hover:no-underline"
                >
                  {item?.label}
                </Text>
              </Text>
            ))}
          </Box>
        )}
      </Box>
    </SiteContainer>
  );
};
export default GrillingGuideContenDescp;
