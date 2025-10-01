import ImageWrapper from "@/components/ImageWrapper";
import { Box } from "@dxp-feed/ui/Box";

function Loader() {
  return (
    <Box
      as="div"
      className="fixed inset-0 bg-[#fff] bg-opacity-70 z-[9999] flex items-center justify-center"
    >
      <ImageWrapper
        src="/recipes/loader.svg"
        width={50}
        height={50}
        alt="loader"
        className="rounded-[50%]"
      />
    </Box>
  );
}

export default Loader;
