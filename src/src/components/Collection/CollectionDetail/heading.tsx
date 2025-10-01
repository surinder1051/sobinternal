import { RenderHTML } from "@/helpers/ServerFuncytions";
import { Text } from "@dxp-feed/ui";
import { Box } from "@dxp-feed/ui/Box";

const CollectionHeading = ({ slug, data,description }: any) => {

  const output = slug.replace(
    /(^|-)(\w)/g,
    (_: any, sep: any, char: any) =>
      (sep === "-" ? " " : "") + char.toUpperCase()
  );
  return (
    <Box as="div" className="flex flex-col gap-6">
      <Text as="h2" className="text-3xl font-sans font-extrabold">
        {output}
      </Text>
      {description && (
        <Text as="p" className="text-body">
          {RenderHTML(description?.html)}
        </Text>
      )}
      {data?.title?.text && (
        <Text as="h3" className="text-2xl font-sans font-extrabold mb-6">
          {data?.title?.text}
        </Text>
      )}
    </Box>
  );
};

export default CollectionHeading;
