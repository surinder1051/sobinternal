import {
  useAppDispatch,
  useAppSelector,
  useRef,
  useState,
} from "@/utils/hooks/reactUseCustomHooks";
import { Box, Button, Columns, Row, Select } from "@dxp-feed/ui";
import { Text } from "@dxp-feed/ui/Text";
import { filterData, setServingSize } from "@/utils/redux/roast/rostCalculator";
import ServingModal from "./ServingModal";

const RoastCalculate: React.FC = () => {
  const dispatch = useAppDispatch();
  const [selectedValue, setSelectedValue] = useState({
    protein: "",
    serving: "",
  });

  const [isModalOpen, setIsModalOpen] = useState(false);
  const { layout: data } = useAppSelector(
    (state: any) => state.getRoastCalculatorLayoutSlice
  );

  const slectRef = useRef<HTMLSelectElement>(null);
  const { servingSize, rostData }: any = useAppSelector(
    (state: any) => state.getRostDataSlice
  );
  const handleFilterRoast = () => {
    if (!selectedValue.serving) {
      setIsModalOpen(true); // Show modal if serving is not selected
      return;
    }
    dispatch(filterData({ ...selectedValue, recipes: rostData }));
    let scroll = 300;
    if (window.innerWidth < 768) {scroll = 520}
    setTimeout(() => {
      window.scrollTo({
        top: scroll,
        behavior: "smooth",
      });
    }, 100);
  };

  const handleChange = (key: string, value: string) => {
    if (key == "protein") {
      dispatch(setServingSize({ protein: value, recipes: rostData }));
      setSelectedValue({ protein: value, serving: "" });
    }
    setSelectedValue((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <>
      <Box ref={slectRef} className="mt-[-24px]" />
      <Row className="items-center md:gap-0 gap-4">
        <Columns className="col-12  col-md-5 col-xl-3 flex flex-col gap-2">
          <Text as="label" className="text-[14px] font-normal">
            {data?.proteintitle ?? ""}
          </Text>
          <Select
          selectAriaLabel="Protein"
            options={
              Array.isArray(data?.proteinlist)
                ? data?.proteinlist?.map((item: any) => ({
                    optionname: item?.label,
                    optionval: item?.label,
                  }))
                : []
            }
            onChange={(value) => handleChange("protein", value)}
            defaultLabel={data?.protienplaceholder ?? "Select Protein Type"}
            className="[&>button]:py-[7px] [&>button]:px-4 [&>button]:rounded-[4px] [&_.line-clamp-1]:text-brandBlack [&_li]:text-brandBlack [&_.line-clamp-1]:text-base [&_li]:text-base [&_ul]:py-2 [&_li]:py-4 [&_.icon-down-arrow]:text-grey950 bg-brandWhite"
          />
        </Columns>

        <Columns className="col-12 col-md-5 col-xl-3 flex flex-col gap-2">
          <Text as="label" className="text-[14px] font-normal">
            {data?.servingsizetitle ?? ""}
          </Text>
          <Select
          selectAriaLabel="Serving Size"
            options={
              Array.isArray(servingSize)
                ? servingSize?.map((item: any) => ({
                    optionname: item,
                    optionval: item,
                  }))
                : []
            }
            defaultLabel={
              !selectedValue?.serving
                ? (data?.servingplaceholder ?? "Select Serving Size")
                : ""
            }
            defaultValue={selectedValue?.serving}
            onChange={(value) => handleChange("serving", value)}
            disabled={!selectedValue?.protein}
            className="[&>button]:py-[7px] [&>button]:px-4 [&>button]:rounded-[4px] [&_.line-clamp-1]:text-brandBlack [&_li]:text-brandBlack [&_.line-clamp-1]:text-base [&_li]:text-base [&_ul]:py-2 [&_li]:py-4 [&_.icon-down-arrow]:text-grey950 bg-brandWhite"
          />
        </Columns>

        <Columns className=" col-md-2 col-12">
          <Button
            className="text-[14px] font-light px-6 h-10 md:mt-8 md:w-auto w-[calc(100%-20px)] !mx-2"
            disabled={!selectedValue.protein}
            onClick={handleFilterRoast}
            aria-label={data?.calculatetitle ?? ""}
          >
            {data?.calculatetitle ?? ""}
          </Button>
        </Columns>
      </Row>

      <ServingModal
        isModalOpen={isModalOpen}
        closeModal={() => setIsModalOpen(false)}
        label="Please select a serving size."
      />
    </>
  );
};
export default RoastCalculate;
