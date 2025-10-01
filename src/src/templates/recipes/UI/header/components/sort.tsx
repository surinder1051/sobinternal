import { useAppDispatch, useState } from "@/utils/hooks/reactUseCustomHooks";
import useMediaQuery from "@/utils/hooks/useMediaQuery";
import { setSort } from "@/utils/redux/recipes/addtolistSlice";
import { Box, Button, Radio, Select, Text } from "@dxp-feed/ui";

const Sort = ({ options, sort }: any) => {
  const [isSortVisible, setIsSortVisible] = useState<boolean>(false);
  const windowWidth = useMediaQuery();
  const isMobile = (windowWidth ?? 0) < 1024;
  const dispatch = useAppDispatch();

  const toggleSort = () => {
    if (isMobile) {
      setIsSortVisible((prev) => !prev);
    }
  };

  const handleSort = (value: string) => {
    const matchedOption = options.find(
      (opt: { optionval: string }) => opt.optionval === value
    );
    dispatch(setSort(matchedOption));
    setIsSortVisible(false);
  };

  const closeSort = () => setIsSortVisible(false);
  return (
    <>
      {isMobile ? (
        <>
        <Button
  variant="outlneWhite"
  onClick={toggleSort}
  aria-label={sort?.optionname}
  className="min-w-fit border bg-brandWhite border-grey350 font-light text-[14px] 
             2xs:text-[12px] xs:text-[14px] gap-2 h-10 whitespace-nowrap px-4"
>
  <span className="demo-icon icon-swap w-[18px] h-[18px] text-[18px] flex items-center justify-center text-[#1C1B1F]"></span>
  {sort?.optionname}
</Button>

          <Box>
            <div
              className={`fixed top-0 left-0 w-full h-full bg-brandBlack bg-opacity-50 z-[999999999] transition-all duration-700 ease-in-out ${
                isSortVisible ? "opacity-60 visible" : "opacity-0 invisible"
              }`}
            ></div>
            <Text
              as="div"
              role="complementary"
              className={`flex flex-col fixed bg-brandWhite right-0 w-full overflow-auto z-[999999999] transition-all duration-700 ease-in-out ${
                isSortVisible ? "bottom-0 visible" : "bottom-[-100%] invisible"
              }`}
            >
              <Button
                className="absolute right-[24px] top-[25px] flex cursor-pointer text-grey950 p-0 bg-transparent hover:bg-transparent focus:bg-transparent border-0"
                onClick={closeSort}
                aria-label="Close sort options"
                variant="icon"
                size="none"
              >
                <span className="icon-close text-body"></span>
              </Button>
              <Box
                as="h1"
                className="font-bold p-6 border-b border-grey350 text-[16px] capitalize"
              >
                Select
              </Box>
              <Text as="ul" className="p-6">
                {options?.map((option: any, i: number) => {
                  if (option?.optionval)
                    return (
                      <Text as="li" key={option.optionval + i}>
                        <label className="flex items-center gap-[10px] text-[14px]">
                          <Box
                            as="div"
                            className="w-12 h-12 flex items-center justify-center"
                          >
                            <Radio
                              name="sortOrder"
                              defaultValue={option?.optionval}
                              defaultChecked={
                                option?.optionval == sort?.optionval
                              }
                              onChange={() => handleSort(option?.optionval)}
                              className="h-[20px] w-[20px] after:w-[10px] after:h-[10px] before:border-grey900 checked:before:border-grey900 checked:after:bg-grey900"
                            />
                          </Box>
                          <Box as="span">{option?.optionname}</Box>
                        </label>
                      </Text>
                    );
                })}
              </Text>
            </Text>
          </Box>
        </>
      ) : (
        <Select
          options={options}
          defaultValue={sort?.optionval}
          onChange={handleSort}
          className="md:[&>button]:!w-[213px] [&>button]:text-grey900 [&>button]:rounded-[4px] [&>button]:pl-4 [&>button]:h-[40px] [&>button]:py-[7px] [&>button]:pr-12 [&>button>span]:text-base [&>button]:bg-brandWhite"
        />
      )}
    </>
  );
};

export default Sort;
