import { Text } from "@dxp-feed/ui/Text";
import { Box } from "@dxp-feed/ui/Box";
import { RecipeCard } from "@/templates/recipes/_components/RecipeCard";
import {
  useAppSelector,
  useEffect,
  useState,
} from "@/utils/hooks/reactUseCustomHooks";
import { searchBySingleIndex } from "@/services/algolia";
import { algoliaConfig } from "@/services/algolia/config";
import EmblaSlider from "@/components/EmblaSlider";
import { DEFAULT_RECIPE_FILTER } from "@/utils/constant";

const RenderedRelatedRecipe = () => {
  const [algoliadata, setAlgoliaData] = useState<any>([]);
  const { selectedRoast } = useAppSelector(
    (state) => state.getRostDataSlice ?? []
  );
  const { layout }: any = useAppSelector(
    (state: any) => state.getRoastCalculatorLayoutSlice
  );
  const algoliaData = async (data: string[]) => {
    const productData = await searchBySingleIndex({
      indexName: algoliaConfig.indexNames.recipes,
      searchParams: {
        filters:
          `${data.length ? data.map((id: string) => `objectID:${id}`).join(" OR ") : null}` +
          ` AND ${DEFAULT_RECIPE_FILTER}`,
      },
    });
    setAlgoliaData(productData?.hits);
  };
  useEffect(() => {
    if (selectedRoast?.relatedRecipes) {
      void algoliaData(selectedRoast?.relatedRecipes);
    }
  }, [selectedRoast]);
  if (algoliadata?.length === 0 || !selectedRoast) return null;
  return (
    <Box as="div">
      <Box
        as="div"
        className="grid md:grid-cols-2 lg:grid-cols-4 w-full mb-4 lg:mb-8 lg:mt-4"
      >
        <Text
          as="h3"
          className="title-tertiary w-full md:text-3xl text-xl font-sans"
        >
            {layout?.relatedresulttitle} 
        </Text>
      </Box>
      <Box className="grid relative gap-6 w-full">
        <EmblaSlider
          align="start"
          thumbnails={false}
          showControls={algoliadata.length > 4}
          options={{ loop: algoliadata.length > 1, dragFree: true }}
          slidesPerView={{ base: 1, sm: 1, md: 2, lg: 3, xl: 4, xxl: 4 }}
          slidesToScroll={{ base: 1 }}
          className="roasterSlider [&>div>div>div>div]:grid [&>div>div>div>div>div]:h-full"
        >
          {algoliadata.map((recipe: any) => (
            <RecipeCard key={recipe?.objectID} item={recipe} />
          ))}
        </EmblaSlider>
      </Box>
    </Box>
  );
};

export default RenderedRelatedRecipe;
