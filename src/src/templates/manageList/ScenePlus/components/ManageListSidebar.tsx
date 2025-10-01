import React from "react";
import { SceneCard, VoilaBanner } from "@/components/ShoppingListSummary";
import { Box, Button, Columns, Text } from "@dxp-feed/ui";
import Link from "@/components/Link";
import {
  useAppDispatch,
  useAppSelector,
  useState,
} from "@/utils/hooks/reactUseCustomHooks";
import { sceneStatesTrigger } from "@/utils/redux/gigya/scene";
import { triggerVerifyCard } from "@/helpers/sceneCardFunctions";
import { useGigya } from "@dxp-feed/gigya";
import { useLogin } from "@/helpers/useCommonFunctions";
import { usePathname, useRouter } from "next/navigation";
import parse from "html-react-parser";
import { dataLayerVoilaButton } from "@/helpers/dataLayer";
import ImageWrapper from "@/components/ImageWrapper";
import { useGigyaAccountInfo } from "@/helpers/gigyaCentralSsoHook";

const ManageListSidebar = () => {
  const dispatch = useAppDispatch();
  const { gigya } = useGigya();
  const [loading, setLoading] = useState(false);
  const { loadLogin } = useLogin();
  const router = useRouter();
  const pathName = usePathname();
  const getGigyaToken = useGigyaAccountInfo();

  const { GridItems } = useAppSelector(
    (state) => state?.shoppingListScenePLusSlice
  );

  const voilaCard = GridItems?.["column-2"]?.[":items"]?.["bscards"];
  const sceneCard = GridItems?.["column-2"]?.[":items"]?.["bscards_890682996"];
  console.log('sceneCard', sceneCard);

  const userSession = useAppSelector((state) => state.gigyaslice);
  const enrollmentStatus = userSession?.scene?.enrollmentStatus;
  const cardLinked = !!userSession?.scene?.cardNumber?.length;

  const addCard = () => {
    dispatch(
      sceneStatesTrigger({
        popupType: "addCard",
        suppression: false,
      })
    );
  };

  const linkCard = async () => {
    const tokenResponse = await getGigyaToken();
    await triggerVerifyCard({
      dispatch,
      gigya,
      setLoading,
      loadLogin,
      pathName,
      router,
      tokenResponse,
    });
  };

  const handleRegisterCta = () => {
    router.push(`${process.env.NEXT_PUBLIC_REGISTER_SCENE_CARD_LINK}`)
  }

  const enrollmentStatusConst = {
    LP01: { CTA: "Verify My Card", onClick: linkCard },
    LP02: { CTA: "Verify My Card", onClick: linkCard },
    LP03: { CTA: "Register your Scene+ card", onClick: handleRegisterCta },
  };

  const showVerifiedCard =
    cardLinked &&
    enrollmentStatus === "LP01" &&
    userSession?.scene?.linkedStatus;

  return (
    <Columns className="lgs:max-w-[320px] 2lg:max-w-[366px] w-full ml-auto px-3 2lg:mt-0 mt-6 shoppingCards">
      <Box className="bg-brandWhite" role="banner">
        <VoilaBanner className="rounded-2xl sm:max-w-[342px] mx-auto voilaCard">
          <ImageWrapper
            className="w-full object-cover"
            src={`${process.env.NEXT_PUBLIC_AEM_PATH_URL}${voilaCard?.image}`}
            alt="Voila by Sobeys"
            width={342}
            height={162}
          />
          <Box as="div" className="p-4">
            <Text
              as="p"
              className="text-xl font-sans  text-grey950 font-extrabold mb-2"
            >
              {voilaCard?.heading}
            </Text>
            <Text as="p" className="text-body text-grey950  [&_a]:text-brandSecondary font-normal mb-4">
              {parse(voilaCard?.description)}
            </Text>
            <Box as="div" className="flex flex-wrap items-center">
              <Button
                variant="primary"
                className="text-body w-full text-brandBlack bg-lightBlue border-lightBlue hover:bg-lightBlue hover:border-lightBlue hover:text-brandBlack focus:bg-lightBlue focus:border-lightBlue focus:text-brandBlack rounded-full ml-auto h-[40px] z-0 relative top-[-2px]"
                onClick={() => {
                  window.open(`${voilaCard?.ctaList?.[0]?.link}`, "_blank");
                  dataLayerVoilaButton({
                    event: "voila_button",
                    click_text: `${voilaCard?.ctaList?.[0]?.linkTitle} Voila`,
                    click_url: voilaCard?.ctaList?.[0]?.link ?? "",
                    page_title: document.title,
                  });
                }}
                aria-label={voilaCard?.ctaList?.[0]?.linkTitle}
              >
                {voilaCard?.ctaList?.[0]?.linkTitle}
                <Text as="span" className="ml-[3px]">
                  <ImageWrapper
                    src={`${process.env.NEXT_PUBLIC_AEM_PATH_URL}${voilaCard?.ctaList?.[0]?.icon}`}
                    width={54}
                    height={16}
                    alt="voila"
                  />
                </Text>
              </Button>
            </Box>
          </Box>
        </VoilaBanner>

        {/* check if user linked with scene point */}
        {enrollmentStatus === "LP00" ? null : showVerifiedCard ? (
          ""
        ) : (
          <SceneCard className="mt-6 rounded-2xl sm:max-w-[342px] mx-auto sceneCard">
            <ImageWrapper
              className="w-full object-cover"
              src={`${process.env.NEXT_PUBLIC_AEM_PATH_URL}${sceneCard?.image}`}
              alt="yourScene"
              width={342}
              height={161}
            />
            <Box as="div" className="p-4">
              <Text
                as="p"
                className="text-xl font-sans  text-grey950 font-extrabold mb-2"
              >
                {sceneCard?.heading}
              </Text>
              <Text as="p" className="text-body text-grey950 font-normal mb-4">
                {parse(sceneCard?.description)}
              </Text>
              <Box as="div" className="flex flex-wrap items-center">
                {userSession?.loggedIn ? (
                  <>
                    {!cardLinked ? (
                      <Button
                        variant="primary"
                        className="text-body font-normal text-white px-3 py-1 min-w-[181px] min-h-[40px]"
                        onClick={() => addCard()}
                        aria-label="Link Scene+ Card"
                      >
                        {/* {sceneCard?.ctaList?.[0]?.linkTitle} */}
                        Link Scene+ Card
                      </Button>
                    ) : (
                      <Button
                        variant="primary"
                        className="text-body font-normal text-white px-3 py-1 min-w-[181px] min-h-[40px]"
                        aria-label={
                          enrollmentStatusConst?.[
                            (enrollmentStatus as keyof typeof enrollmentStatusConst) ??
                              "LP03"
                          ]?.CTA
                        }
                        onClick={() =>
                          enrollmentStatusConst?.[
                            (enrollmentStatus as keyof typeof enrollmentStatusConst) ??
                              "LP03"
                          ]?.onClick?.()
                        }
                      >
                        {/* {sceneCard?.ctaList?.[0]?.linkTitle} */}
                        {
                          enrollmentStatusConst?.[
                            (enrollmentStatus as keyof typeof enrollmentStatusConst) ??
                              "LP03"
                          ]?.CTA
                        }
                      </Button>
                    )}
                  </>
                ) : (
                  <Button
                    variant="primary"
                    className="text-body font-normal text-brandWhite px-3 py-1 min-w-[181px] min-h-[40px]"
                    aria-label="Login"
                    onClick={() => loadLogin("login")}
                  >
                    Login
                  </Button>
                )}
                <Link
                  href={sceneCard?.ctaList?.[1]?.link}
                  className="text-body ml-[2px] font-bold  text-brandSecondary underline min-w-[101px] text-center leading-10"
                  aria-label={sceneCard?.ctaList?.[1]?.linkTitle}
                >
                  {sceneCard?.ctaList?.[1]?.linkTitle}
                </Link>
              </Box>
            </Box>
          </SceneCard>
        )}
      </Box>
    </Columns>
  );
};

export default ManageListSidebar;
