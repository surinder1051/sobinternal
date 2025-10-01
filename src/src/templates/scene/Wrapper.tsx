"use client";

import BreadcrumbWrapper from "@/components/Breadcrumb";
import { SiteContainer } from "@/components/Container";
import Loader from "@/components/Loader";
import { useLogin } from "@/helpers/useCommonFunctions";
import { useAppSelector, useEffect } from "@/utils/hooks/reactUseCustomHooks";
import { Box } from "@dxp-feed/ui";
import YourProfile from "./YourProfile";
import EarnPoints from "./EarnPoints";
import SceneInfo from "./SceneInfo";
import { RootState } from "@/utils/redux/store";

export default function Wrapper() {
  const userSession = useAppSelector((state) => state.gigyaslice);
  const { loadLogin } = useLogin();

  const breadcrumb = [
    { text: "Home", href: "/" },
    { text: "Scene+", href: null },
  ];

  useEffect(() => {
    if (!userSession.loggedIn && !userSession.isLoading) {
      loadLogin("login");
    }
  }, [userSession]);

  const sceneContent = useAppSelector(
    (state: RootState) => state?.sceneContent?.items
  );
  // console.log("this is sceneContent", sceneContent);

  return userSession?.isLoading ? (
    <Loader />
  ) : (
    <>
      <Box
        as="section"
        className="border-t-[1px] border-grey300 border-solid relative"
      >
        <SiteContainer>
          <BreadcrumbWrapper breadcrumbList={breadcrumb} />
        </SiteContainer>
        <YourProfile sceneContent={sceneContent} />
        <SceneInfo sceneContent={sceneContent} />
        <EarnPoints sceneContent={sceneContent} />
      </Box>
    </>
  );
}
