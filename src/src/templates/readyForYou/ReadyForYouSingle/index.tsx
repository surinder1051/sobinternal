"use client";
import { SiteContainer } from "@/components/Container";
import { Row } from "@dxp-feed/ui/Row";
import { Columns } from "@dxp-feed/ui/Columns";
import { Box } from "@dxp-feed/ui/Box";
import ImageWrapper from "@/components/ImageWrapper";
import CardGrid from "../_component/CardGrid";
import EmblaSlider from "@/components/EmblaSlider";
import {
  useAppDispatch,
  useAppSelector,
  useEffect,
  useState,
} from "@/utils/hooks/reactUseCustomHooks";
import { getReadyForYouData } from "@/utils/redux/readyForYou/readyForYou/actions";
import { toSlug } from "../CommonFunctions";
import { Text } from "@dxp-feed/ui/Text";
import { useRouter } from "next/navigation";
import Loader from "@/components/Loader";
import BigImagePopup from "./_component/BigImagePopup";
import { Button } from "@dxp-feed/ui/Button";
import AEMBreadcrumb from "@/components/AEMBreadcrumb";
import "@/styles/emblaProductSlider.css";
import { RenderHTML } from "@/helpers/ServerFuncytions";
const ReadyForYouSingle: any = ({ slug, data }: any) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [imageSize, setImageSize] = useState({
    width: 464, // Default width
    height: 343, // Default height
  });

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  const dispatch = useAppDispatch();
  useEffect(() => {
    void dispatch(getReadyForYouData());
  }, [dispatch]);
  const { recipes, isLoading } = useAppSelector(
    (state: any) => state.getReadyForYouDataSlice
  );
  const selecteRecipe = Array?.isArray(recipes)
    ? recipes.find((item: any) => toSlug(item?.title) == slug)
    : {};
  const router = useRouter();
  const ProductData = Array.isArray(recipes)
    ? recipes.filter(
        (item: any) =>
          item?.readyForYouCategory?.some((category: any) =>
            selecteRecipe?.readyForYouCategory?.includes(category)
          ) && selecteRecipe?.title != item?.title
      )
    : [];
  const [layout, setLayout] = useState<any>({});
  const PrivacyItems =
    layout?.[":items"]?.["root"]?.[":items"]?.["container"]?.[":items"]?.[
      "container"
    ]?.[":items"];
  // Update layout when data changes
  useEffect(() => {
    setLayout(data);
  }, [data]);

  const breadcrumbList = [
    { text: "Home", href: "/" },
    { text: "Ready For you", href: "/ready-for-you" },
    { text: selecteRecipe?.title, href: null, required: true },
  ];
  if (Array.isArray(recipes) && recipes.length > 0 && !selecteRecipe?.title) {
    router.push("/not-found");
  }
  if (isLoading) {
    return (
      <Loader className="fixed inset-0 bg-[#fff] bg-opacity-70 z-[9999] flex items-center justify-center" />
    );
  }
  return (
    <>
      <Box>
        <SiteContainer>
          <Row>
            <Columns>
              <AEMBreadcrumb breadcrumb={breadcrumbList} data={layout} />
            </Columns>
          </Row>
        </SiteContainer>
      </Box>
      <Box>
        <SiteContainer>
          <Box className="flex flex-wrap lg:flex-nowrap gap-6 mt-0 mb-6 md:my-6">
            <Box className="w-[100%] lg:w-[40%] relative max-w-[1000px]">
              <ImageWrapper
                src={
                  selecteRecipe?.featuredImage?._publishUrl ??
                  "/dummy_image.png"
                }
                alt={selecteRecipe?.title}
                width={464}
                height={343}
                className="object-cover w-full h-full rounded-2xl"
                onLoad={(event: any) => {
                  // Send the actual dimensions to the modal
                  setImageSize({
                    width: event.target.naturalWidth,
                    height: event.target.naturalHeight,
                  });
                }}
              />
              <Button
                variant={"icon"}
                className="absolute bottom-2 right-2 p-0"
                onClick={openModal}
                aria-label="Enlarge image"
              >
                <ImageWrapper
                  src="/ready-for-you/resize-icon.svg"
                  alt="resize-icon"
                  width={48}
                  height={48}
                  className="object-cover w-full rounded-2xl cursor-pointer"
                />
              </Button>
            </Box>

            {/* Open Modal with Actual Size */}
            <BigImagePopup
              isOpen={isModalOpen}
              onClose={closeModal}
              imagealt={selecteRecipe?.title}
              Image={
                selecteRecipe?.featuredImage?._publishUrl ??
                "/ready-for-you/beef-kabobs.jpg"
              }
              imageSize={imageSize}
            />

            <Box className="w-[100%] lg:w-[80%]">
              <Text as="h1" className="text-2xl font-bold mb-6 font-sans">
                {selecteRecipe?.title}
              </Text>
              <Box
                as="div"
                className="[&>p]:text-body space-y-4 [&>p]:mt-4 [&>h3]:text-sans [&>h3]:text-xl [&>h3]:font-extrabold [&>strong]:block [&>strong]:py-2 [&>p>strong]:py-1 [&>ol]:list-inside [&>ol>li]:text-body [&>ol]:mt-3 [&>ol>li]:list-disc "
              >
                {RenderHTML(selecteRecipe?.recipeDescription?.html)}
              </Box>
            </Box>
          </Box>
        </SiteContainer>
        <Box as="section" className="bg-neutral-100">
          <SiteContainer className="w-full mx-auto pt-6 lg:pt-12">
            <Box
              as="h2"
              className="text-2xl text-center font-bold mb-4 lg:mb-8"
            >
              {RenderHTML(PrivacyItems?.["text"]?.["text"])}
            </Box>
          </SiteContainer>
          {Array.isArray(ProductData) && ProductData.length > 0 ? (
            <SiteContainer className="pb-[36px] !pl-6 !pr-0 md:!pl-12 lgs:!px-[48px] w-full">
              <EmblaSlider
                align="center"
                options={{ loop: false, align: "start", dragFree: true }}
                slidesPerView={{ base: 1, sm: 1, md: 2, lg: 4, xl: 4, xxl: 4 }}
                slidesToScroll={{
                  base: 1,
                }}
                showControls={false}
                thumbnails={false}
                className=" embla_ShopSlider embla_relatedArticle embla_readyforyouSlider"
              >
                {ProductData.map((item, index) => (
                  <CardGrid key={index + "w"} className="h-full" item={item} />
                ))}
              </EmblaSlider>
            </SiteContainer>
          ) : (
            <Text as="h2" className="text-center pb-8">
              More Ready for You products coming soon!
            </Text>
          )}
        </Box>
      </Box>
      <BigImagePopup
        isOpen={isModalOpen}
        onClose={closeModal}
        imagealt={selecteRecipe?.featuredImage}
        Image={selecteRecipe?.featuredImage?._publishUrl ?? "/dummy_image.png"}
      />
    </>
  );
};

export default ReadyForYouSingle;
