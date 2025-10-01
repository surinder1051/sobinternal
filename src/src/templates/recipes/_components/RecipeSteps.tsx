import { Box } from "@dxp-feed/ui/Box";
import { Text } from "@dxp-feed/ui/Text";
import { Checkbox } from "@dxp-feed/ui";
import {
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "@/utils/hooks/reactUseCustomHooks";
import { calculateProgress } from "../common/commonRecipeFunctions";
import { usePathname } from "next/navigation";

import {
  getWithExpiry,
  setWithExpiry,
} from "../common/commonRecipeFunctions/localStorageWithExpiry";
import RecipeStepHeader from "../UI/RecipeDetailComponents/RecipeStepHeader";
import { RenderHTML } from "@/helpers/ServerFuncytions";
import { recipeStepCompletion } from "@/helpers/dataLayer";

interface RecipeStepsProps {
  steps: { [key: number]: string };
}
const TTL_8_HOURS = 8 * 60 * 60 * 1000; // 8 hours in ms
const RecipeSteps = ({
  steps,
  aemData,
  title,
}: {
  steps: RecipeStepsProps;
  aemData?: any;
  title: string;
}) => {
  const pathname = usePathname();
  const stepEntries = useMemo(() => Object.entries(steps), [steps]);
  const slug = pathname.split("/").pop();
  const localStorageKey = `recipe::${slug}`;

  const [directions, setDirections] = useState(() =>
    stepEntries.map(([_, step], index) => ({
      key: index + 1,
      step,
      selected: false,
    }))
  );

  // Load saved state
  useEffect(() => {
    const saved = getWithExpiry<typeof directions>(localStorageKey);
    if (saved) {
      setDirections(saved);
    }
  }, [localStorageKey]);

  // Use callback to avoid function recreation
  const handleChange = useCallback(
    (id: number) => {
      setDirections((prev) => {
        const updated = prev.map((step) =>
          step.key === id ? { ...step, selected: !step.selected } : step
        );

        // Save to localStorage with expiry
        setWithExpiry(localStorageKey, updated, TTL_8_HOURS);
        const progress = calculateProgress(updated);
        recipeStepCompletion({
          event: "recipe_step_completion",
          recipe_name: title || "",
          recipe_percentage: `${progress}`,
          page_title: document.title,
        });
        return updated;
      });
    },
    [localStorageKey]
  );

  // Memoized progress calculation
  const progressPercentage = useMemo(
    () => calculateProgress(directions),
    [directions]
  );

  return (
    <Box
      as="div"
      className="flex flex-col gap-0 md:gap-6 bg-grey100 md:bg-brandWhite relative before:content-[''] before:absolute after:content-[''] after:absolute before:block after:block before:h-full after:h-full before:bg-grey100 after:bg-grey100 before:w-6 after:w-6 before:left-[-24px] after:right-[-24px]  before:top-0  after:top-0 md:before:content-none md:after:content-none"
    >
      <RecipeStepHeader
        progressPercentage={progressPercentage}
        show={directions.length > 0}
      />
      <Text as="ol" className="flex flex-col gap-6 py-6 md:p-0">
        {steps &&
          directions.map((direction, index) => (
            <Text
              as="li"
              className="flex justify-between gap-6 last:mb-6"
              key={`${direction.key + index}`}
            >
              <Text as="p" className="flex gap-[10px]">
                <Text
                  as="span"
                  className="w-[30px] h-[30px] bg-brandWhite md:bg-grey300 text-[16px] rounded-full flex items-center justify-center p-[15px]"
                >
                  {index + 1}
                </Text>
                <Text
                  as="span"
                  className="text-[14px] font-normal [&>a]:text-brandSecondary [&>a:hover]:no-underline [&>a]:underline"
                >
                  {RenderHTML(direction.step)}
                </Text>
              </Text>
              <Text
                as="span"
                className="w-12 h-12 flex items-start justify-end"
              >
                <Checkbox
                  aria-label="Accept terms and conditions"
                  checked={direction.selected}
                  defaultChecked={direction.selected}
                  onChange={() => handleChange(direction.key)}
                  readOnly
                />
              </Text>
            </Text>
          ))}
      </Text>
    </Box>
  );
};

export default RecipeSteps;
