import { RenderHTML } from "@/helpers/ServerFuncytions";
import { useAppSelector } from "@/utils/hooks/reactUseCustomHooks";
import { AemRecipeModelData } from "@/utils/types/aem";
import { Box, Text } from "@dxp-feed/ui";
import React from "react";

const LoginBanner = ({
  aemModalData,
}: {
  aemModalData: AemRecipeModelData;
}) => {
  const { uid: userId } = useAppSelector((state) => state.gigyaslice);
  return (
    <>
      {!userId && (
        <Box
          as="div"
          className="bg-grey300 p-4 [&>p]:text-[14px] [&>strong]:text-[14px] mt-6 md:mt-0 rounded-[4px] flex gap-1 flex-col
              max-w-[952px] mb-2"
        >
          {aemModalData?.loginBannerText?.html ? (
            <>{RenderHTML(aemModalData?.loginBannerText?.html)}</>
          ) : (
            <>
              <Text as="p">
                Log in to save recipes to your personal Recipe Lists, create new
                lists, and add recipes to your Favourites!
              </Text>
              <Text as="p">
                <Text as="strong">Note:</Text> Recipes added to Favourites
                without logging in won&lsquo;t be saved permanently.
              </Text>
            </>
          )}
        </Box>
      )}
    </>
  );
};
export default React.memo(LoginBanner);
