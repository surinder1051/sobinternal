import { useState, useCallback } from "@/utils/hooks/reactUseCustomHooks";
import { Box } from "@dxp-feed/ui";
import { useDispatch } from "react-redux";
import { resetListStore, setPageIndex } from "@/utils/redux/storeLocator";
import CloseableTag from "@/components/CloseableTag";
import MobileViewStoresFilter from "@/templates/stores/MobileViewStoresFilter";
import { FilterDropdown } from "@/templates/stores/FilterDropdown";
import { STORE_TYPE_OPTIONS } from "@/helpers/storeLocatorHelper";

interface StoreFiltersProps {
  bannerCheck: string[];
  setBannerCheck: React.Dispatch<React.SetStateAction<string[]>>;
  departmentCheck: string[];
  priovinceCheck: string[];
  setListLoading: React.Dispatch<React.SetStateAction<boolean>>;
  setDepartmentCheck: React.Dispatch<React.SetStateAction<string[]>>;
  setPriovinceCheck: React.Dispatch<React.SetStateAction<string[]>>;
  addressProvince?: string[];
  departmentTypes?: string[];
}

const StoreFilters: React.FC<StoreFiltersProps> = ({
  bannerCheck,
  setBannerCheck,
  departmentCheck,
  priovinceCheck,
  setDepartmentCheck,
  setPriovinceCheck,
  setListLoading,
  addressProvince,
  departmentTypes,
}) => {
  const dispatch = useDispatch();
  const [mobileViewToggle, setMobileViewToggle] = useState<boolean>(false);

  // Toggle filter function for all filter types
  const toggleFilter = useCallback(
    (
      filter: string,
      selectedFilters: string[],
      setFilters: React.Dispatch<React.SetStateAction<string[]>>
    ) => {
      setListLoading(true);
      setFilters((prev) =>
        prev.includes(filter)
          ? prev.filter((item) => item !== filter)
          : [...prev, filter]
      );
      dispatch(resetListStore());
      dispatch(setPageIndex(0));
    },
    [dispatch]
  );

  // Handle Close Tag
  const handleCloseTag = useCallback(
    (selectedCheck: string) => {
      if (bannerCheck.includes(selectedCheck)) {
        setBannerCheck((prev) =>
          prev.filter((check) => check !== selectedCheck)
        );
      } else if (priovinceCheck.includes(selectedCheck)) {
        setPriovinceCheck((prev) =>
          prev.filter((check) => check !== selectedCheck)
        );
      } else if (departmentCheck.includes(selectedCheck)) {
        setDepartmentCheck((prev) =>
          prev.filter((check) => check !== selectedCheck)
        );
      }
    },
    [
      bannerCheck,
      priovinceCheck,
      departmentCheck,
      setBannerCheck,
      setPriovinceCheck,
      setDepartmentCheck,
    ]
  );

  const handleMobileViewToggle = () => setMobileViewToggle((prev) => !prev);
  const totalCheckCount = [
    ...priovinceCheck,
    ...departmentCheck,
    ...bannerCheck,
  ].length;

  const FILTERS = [
    {
      title: "Province",
      state: priovinceCheck,
      options: addressProvince?.map((item: any) => ({
        label: item?.optionname,
      })),
      setState: setPriovinceCheck,
    },
    {
      title: "Departments",
      state: departmentCheck,
      options: departmentTypes?.map((d: any) => ({ label: d })),
      setState: setDepartmentCheck,
    },
    {
      title: "Store Type",
      state: bannerCheck,
      options: STORE_TYPE_OPTIONS.map((b: any) => ({ label: b })),

      setState: setBannerCheck,
    },
  ];

  return (
    <>
      {/* Desktop Filter Dropdowns */}
      <Box className="md:block hidden">
        <Box className="flex gap-4 lgs:justify-center items-center w-full">
          {FILTERS.map(({ title, state, options, setState }) => (
            <FilterDropdown
              key={title}
              title={title}
              selectedFilters={state}
              options={options?.map((option: any) => option?.label) || []}
              setFilters={setState}
              toggleFilter={(option) => toggleFilter(option, state, setState)}
              setListLoading={setListLoading}
            />
          ))}
        </Box>
      </Box>

      {/* Mobile Filter Button */}
      <button
        className="border-grey350 border-[1px] border-solid py-[6px] min-h-10 text-body pr-6 pl-4 rounded-full flex md:hidden items-center gap-4"
        onClick={() => setMobileViewToggle(true)}
        aria-label={
          totalCheckCount
            ? `Filter Stores (${totalCheckCount})`
            : `Filter Stores`
        }
      >
        <span className="icon-filter text-[10px]" />
        {totalCheckCount
          ? `Filter Stores (${totalCheckCount})`
          : `Filter Stores`}
      </button>

      {/* Selected Filters as Tags */}
      {totalCheckCount > 0 && (
        <Box className="flex gap-4 lgs:justify-center items-center w-full lgs:mt-6 mt-4 flex-wrap">
          {[...bannerCheck, ...priovinceCheck, ...departmentCheck].map(
            (selectedCheck) => (
              <CloseableTag
                key={selectedCheck}
                label={selectedCheck}
                onClose={() => {
                  handleCloseTag(selectedCheck);
                  setListLoading(true);
                }}
              />
            )
          )}
        </Box>
      )}

      {/* Mobile Filter View */}
      {/* {mobileViewToggle && ( */}
        <MobileViewStoresFilter
          handleMobileViewToggle={handleMobileViewToggle}
          mobileViewToggle={mobileViewToggle}
          bannerCheck={bannerCheck}
          setBannerCheck={setBannerCheck}
          priovinceCheck={priovinceCheck}
          setPriovinceCheck={setPriovinceCheck}
          departmentCheck={departmentCheck}
          setDepartmentCheck={setDepartmentCheck}
          setListLoading={setListLoading}
          className={`md:invisible md:hidden ${mobileViewToggle && "visible"}`}
          addressProvince={addressProvince}
          departmentTypes={departmentTypes}
        />
      {/* )} */}
    </>
  );
};

export default StoreFilters;
