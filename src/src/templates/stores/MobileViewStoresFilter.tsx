"use client";
import { useState, useEffect } from "@/utils/hooks/reactUseCustomHooks";
import { Checkbox, Text, Box, Button, SlidePanel } from "@dxp-feed/ui";
import { useDispatch } from "react-redux";
import { resetListStore, setPageIndex } from "@/utils/redux/storeLocator";
import { STORE_TYPE_OPTIONS } from "@/helpers/storeLocatorHelper";

interface IMobileViewStoresFilter {
  handleMobileViewToggle: () => void;
  mobileViewToggle: boolean;
  bannerCheck: string[];
  setBannerCheck: React.Dispatch<React.SetStateAction<string[]>>;
  departmentCheck: string[];
  priovinceCheck: string[];
  setListLoading: React.Dispatch<React.SetStateAction<boolean>>;
  setDepartmentCheck: React.Dispatch<React.SetStateAction<string[]>>;
  setPriovinceCheck: React.Dispatch<React.SetStateAction<string[]>>;
  className?: string;
  addressProvince: any;
  departmentTypes: any;
}

const MobileViewStoresFilter = ({
  handleMobileViewToggle,
  mobileViewToggle,
  bannerCheck,
  setBannerCheck,
  departmentCheck,
  priovinceCheck,
  setDepartmentCheck,
  setPriovinceCheck,
  setListLoading,
  className,
  addressProvince,
  departmentTypes,
}: IMobileViewStoresFilter) => {
  const [selectedProvinces, setSelectedProvinces] =
    useState<string[]>(priovinceCheck);
  const [selectedDepartments, setSelectedDepartments] =
    useState<string[]>(departmentCheck);
  const [selectedStoreTypes, setSelectedStoreTypes] =
    useState<string[]>(bannerCheck);
  const dispatch = useDispatch();
  const [sectionsOpen, setSectionsOpen] = useState<any>({
    province: true,
    department: true,
    storeType: true,
  });

  // Inside the component
  useEffect(() => {
    setSelectedProvinces(priovinceCheck);
    setSelectedDepartments(departmentCheck);
    setSelectedStoreTypes(bannerCheck);
  }, [priovinceCheck, departmentCheck, bannerCheck]);

  // Toggle checkbox selection
  const toggleSelection = (
    selectedList: string[],
    setSelectedList: React.Dispatch<React.SetStateAction<string[]>>,
    item: string
  ) => {
    setSelectedList((prev) =>
      prev.includes(item) ? prev.filter((i) => i !== item) : [...prev, item]
    );
  };

  // Appling filter changes to parent state
  const handleApplyFilters = () => {
    const noChanges =
      JSON.stringify(selectedStoreTypes) === JSON.stringify(bannerCheck) &&
      JSON.stringify(selectedProvinces) === JSON.stringify(priovinceCheck) &&
      JSON.stringify(selectedDepartments) === JSON.stringify(departmentCheck);
    //returning if use dont chnage any chek box
    if (noChanges) {
      handleMobileViewToggle();
      return;
    }
    setListLoading(true);
    dispatch(resetListStore());
    dispatch(setPageIndex(0));
    setBannerCheck(selectedStoreTypes);
    setPriovinceCheck(selectedProvinces);
    setDepartmentCheck(selectedDepartments);
    handleMobileViewToggle();
  };

  const clearFilters = () => {
    setSelectedProvinces([]);
    setSelectedDepartments([]);
    setSelectedStoreTypes([]);
  };
  const allProvinceCodes = addressProvince?.map(
    (address: any) => address?.optionval
  );
  return (
    <SlidePanel
      isOpen={mobileViewToggle}
      className={`w-full overflow-y-scroll ${className}`}
      overlayClass="hidden"
    >
      <Box className="">
        {/* Header */}
        <Box className="flex justify-between items-center border-b-[2px] border-b-grey350 p-6">
          <h2 className="font-bold text-base">Filter Stores</h2>
          <button onClick={handleMobileViewToggle} aria-label="Close Button">
            <span className="icon-close text-body px-[5px]"></span>
          </button>
        </Box>

        {[
          {
            title: "Province",
            options: allProvinceCodes,
            selected: selectedProvinces,
            setSelected: setSelectedProvinces,
            key: "province",
          },
          {
            title: "Departments",
            options: departmentTypes,
            selected: selectedDepartments,
            setSelected: setSelectedDepartments,
            key: "department",
          },
          {
            title: "Store Type",
            options: STORE_TYPE_OPTIONS,
            selected: selectedStoreTypes,
            setSelected: setSelectedStoreTypes,
            key: "storeType",
          },
        ].map(({ title, options, selected, setSelected, key }) => (
          <Box
            key={key}
            className="m-6 mb-0 border-b-[2px] border-b-grey350 !pb-0"
          >
            <button
              onClick={() =>
                setSectionsOpen((prev: any) => ({ ...prev, [key]: !prev[key] }))
              }
              aria-label={title}
              className="flex justify-between w-full text-left relative mb-6 text-base font-bold"
            >
              {title}
              <span
                className={`text-[8px] absolute right-2  top-[30%] ${sectionsOpen[key] ? "icon-up-arrow" : "icon-down-arrow"}`}
              ></span>
            </button>
            {sectionsOpen[key] && (
              <Box className="flex flex-col pl-[15px] pb-[9px] -mt-[16px] max-h-[220px] overflow-y-auto">
                {options.map((option: any) => (
                  <label
                    key={option}
                    className="flex !py-[15px] items-center space-x-2"
                  >
                    <Checkbox
                      className="min-w-[18px] min-h-[18px] mr-2"
                      checked={selected.includes(option)}
                      onChange={() =>
                        toggleSelection(selected, setSelected, option)
                      }
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          toggleSelection(selected, setSelected, option)
                        }
                      }}
                    />
                    <Text>{option}</Text>
                  </label>
                ))}
              </Box>
            )}
          </Box>
        ))}

        {/* Action Buttons */}
        <Box className="mt-6 py-[30px] px-6 shadow-[-0px_-4px_25px_0_rgba(0,0,0,0.1)] flex flex-col justify-center gap-[10px]">
          <Button
            className="w-full py-2 px-6 min-h-10 !text-body"
            onClick={handleApplyFilters}
            aria-label={"Update Results"}
          >
            Update Results
          </Button>
          <Text
            as="button"
            className="w-full py-2 font-semibold-brandSecondary bg-brandWhite text-brandSecondary cursor-pointer text-center font-bold underline text-body min-h-10"
            onClick={clearFilters}
            aria-label="Clear all"
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                clearFilters();
              }
            }}
          >
            Clear all
          </Text>
        </Box>
      </Box>
    </SlidePanel>
  );
};

export default MobileViewStoresFilter;
