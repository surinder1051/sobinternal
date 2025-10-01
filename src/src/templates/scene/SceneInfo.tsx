"use client";

import { SiteContainer } from "@/components/Container";
import {
  useAppDispatch,
  useAppSelector,
  useState,
} from "@/utils/hooks/reactUseCustomHooks";
import { Box, Row, Columns, Button, Text } from "@dxp-feed/ui";
import Link from "@/components/Link";
import ScenePlusBalance from "./ScenePlusBalance";
import TransactionHistory from "./TransactionHistory";
import { sceneStatesTrigger } from "@/utils/redux/gigya/scene";
import { triggerVerifyCard } from "@/helpers/sceneCardFunctions";
import { useGigya } from "@dxp-feed/gigya";
import { useLogin } from "@/helpers/useCommonFunctions";
import { usePathname, useRouter } from "next/navigation";
import { addDataLayer } from "@/helpers/dataLayer";
import Loader from "@/components/Loader";
import { useGigyaAccountInfo } from "@/helpers/gigyaCentralSsoHook";

export default function SceneInfo({ sceneContent }: any) {
  const userSession = useAppSelector((state) => state.gigyaslice);
  const { gigya } = useGigya();
  const dispatch = useAppDispatch();
  const [loading, setLoading] = useState(false);
  const { loadLogin } = useLogin();
  const router = useRouter();
  const pathName = usePathname();
  const getGigyaToken = useGigyaAccountInfo();

  const addCard = () => {
    dispatch(
      sceneStatesTrigger({
        popupType: "addCard",
        suppression: false,
      })
    );
  };
  const linkCard = async () => {
    setLoading(true);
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

  return (
    <Box as="section" className="lgs:py-12 py-6">
      <SiteContainer>
        <Row>
          <Columns className="col-12">
            {!userSession?.scene?.cardNumber?.length ? (
              <Box className="connect-scene-screen">
                <Text as="h2" className="text-xl font-sans mb-6">
                  Connect your Scene+ card to receive your offers.
                </Text>
                <Box className="flex 2md:flex-row flex-col gap-2">
                  <Button
                    rounded="full"
                    className="font-normal min-h-10 px-6 text-[14px]"
                    onClick={() => addCard()}
                    aria-label="Connect your Scene+ card"
                  >
                    Connect your Scene+ card
                  </Button>
                  <Button
                    variant="outline"
                    rounded="full"
                    className="font-normal min-h-10 px-6 text-[14px]"
                    aria-label="Sign up for a Scene+ card"
                  >
                    <Link
                      href={
                        process.env.NEXT_PUBLIC_REGISTER_SCENE_CARD_LINK || ""
                      }
                      className=""
                      target="_blank"
                    >
                      Sign up for a Scene+ card
                    </Link>
                  </Button>
                </Box>
              </Box>
            ) : (
              <Box className="connect-scene-balance-screen">
                {!userSession?.scene?.linkedStatus ? (
                  <>
                    <ScenePlusBalance
                      cardNumber={userSession?.scene?.cardNumber}
                    />
                    {["LP01", "LP02"].includes(
                      userSession?.scene?.enrollmentStatus
                    ) ? (
                      <Box className="flex gap-2">
                        <Button
                          rounded="full"
                          className={`font-normal text-[14px] px-6 min-h-10`}
                          onClick={() => linkCard()}
                          aria-label="Verify my Scene+ card"
                        >
                          Verify my Scene+ card
                        </Button>
                        {loading ? (
                          <Loader className="fixed inset-0 bg-[#fff] bg-opacity-70 z-[9999] flex items-center justify-center" />
                        ) : (
                          ""
                        )}
                      </Box>
                    ) : ["LP03"].includes(
                        userSession?.scene?.enrollmentStatus
                      ) ? (
                      <Box className="flex flex-col w-full">
                        <Text className="text-xl font-extrabold font-sans pb-6">
                          Looks like this is a new Scene+ card
                        </Text>
                        <button
                          className="buttonDirection !w-[228px] text-[14px] !border-[1px]  !border-brandSecondary focus:!text-brandSecondary"
                          type="submit"
                          aria-label="Register Scene+ Card"
                        >
                          <Link
                            href={
                              process.env
                                .NEXT_PUBLIC_REGISTER_SCENE_CARD_LINK || ""
                            }
                            className="icon-third-party flex gap-3 items-center"
                            onClick={() => {
                              // addDataLayer({
                              //   event: "scene_registration",
                              //   click_text: "Register Scene+ Card",
                              //   click_url: "step_1",
                              //   page_title:
                              //     typeof window != "undefined"
                              //       ? document?.title
                              //       : "",
                              // });
                            }}
                            target="_blank"
                          >
                            Register Scene+ Card
                          </Link>
                        </button>
                        <Text as="p" className="text-body mt-5">
                          Having trouble?{" "}
                          <Link
                            href={
                              process.env.NEXT_PUBLIC_SCENE_SUPPORT_LINK || ""
                            }
                            className="text-body font-semibold text-brandSecondary pb-6 underline"
                            target="_blank"
                          >
                            Contact Scene+ Support
                          </Link>
                        </Text>
                      </Box>
                    ) : ["LP00"].includes(
                        userSession?.scene?.enrollmentStatus
                      ) ? (
                      <Box className="flex gap-2 items-center">
                        <Text
                          as="span"
                          className="icon-error text-red200 text-xl"
                        />
                        <Text className="text-body">
                          Please check your Scene+ card number. If you are still
                          experiencing issues, contact Scene+ support at
                          1-866-586-2805.
                        </Text>
                      </Box>
                    ) : (
                      <></>
                    )}
                  </>
                ) : (
                  <>
                    <ScenePlusBalance
                      cardInfo={userSession?.scene?.info}
                      cardNumber={userSession?.scene?.cardNumber}
                    />
                    {["LP01", "LP02"].includes(
                      userSession?.scene?.enrollmentStatus
                    ) ? (
                      <TransactionHistory
                        id_token={userSession?.id_token || ""}
                        uid={userSession?.uid || ""}
                        enrollmentStatus={userSession?.scene?.enrollmentStatus}
                        points={userSession?.scene?.info?.pointBalance}
                        dispatch={dispatch}
                      />
                    ) : (
                      <></>
                    )}
                  </>
                )}
              </Box>
            )}
          </Columns>
        </Row>
      </SiteContainer>
    </Box>
  );
}
