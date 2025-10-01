"use client";
import BreadcrumbWrapper from "@/components/Breadcrumb";
import { SiteContainer } from "@/components/Container";
import { Row, Columns } from "@dxp-feed/ui";
import VerifyCard from "@/templates/gigya/verifyCard";
import {
  useAppSelector,
  useState,
  useAppDispatch,
} from "@/utils/hooks/reactUseCustomHooks";
import { useEffect } from "react";
import { useLogin } from "@/helpers/useCommonFunctions";
import { useRouter, useSearchParams } from "next/navigation";
import Loader from "@/components/Loader";
import { useGigya, useGigyaAccount } from "@dxp-feed/gigya";
import VerifyCardThankYou from "@/templates/gigya/verifyCardThankYou";
import { setAlert } from "@/utils/redux/gigya/scene";
import { accountLinkingMessage } from "@/helpers/sceneAccountLinkingMessage";
import { encrypt } from "@/utils/encrypt";

import {
  setCookie as nextSetCookie,
  getCookie as nextGetCookie,
} from "cookies-next";
import { generateNonce } from "@/helpers/noncehelper";
import { setLogoutUser } from "@/utils/redux/gigya/logout/index";
import { useGigyaAccountInfo } from "@/helpers/gigyaCentralSsoHook";
import { REVERSE_CARD_STATUS } from "@/utils/constant";

const breadcrumb = [
  { text: "Home", href: "/" },
  { text: "Verify Card", href: null },
];

export default function Wrapper() {
  const { gigya, isLoaded } = useGigya();
  const [sceneLinked, setSceneLinked] = useState<boolean>(false);
  const userSession = useAppSelector((state) => state.gigyaslice);
  const { loadLogin } = useLogin();
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const searchParams = useSearchParams();
  const { isAuthorized } = useGigyaAccount({ gigya, isLoaded });
  const dispatch = useAppDispatch();
  const getGigyaToken = useGigyaAccountInfo();
  const [sendCodeRequest, setSendCodeRequest] = useState(true);
  const [resendDisabled, setResendDisabled] = useState<boolean>(false);

  const sendVerifyCode = async (response: any) => {
    setSendCodeRequest(false);
    const tokenResponse = await getGigyaToken();
    const request = await fetch("/api/services/linkAccount", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${encrypt(crypto.randomUUID()).toUpperCase()}`,
        focus: tokenResponse?.idToken,
        "x-nonce-token": generateNonce(),
      },
      body: JSON.stringify({}),
    });

    try {
      const json = await request.json();
      if (request?.status === 439) {
        dispatch(
          setAlert({
            message: json?.message,
            color: "error",
            isError: true,
          })
        );
        dispatch(setLogoutUser(true));
        return;
      }
      if (json.status) {
        await nextSetCookie("verify_code_req", "true", {
          maxAge: 15 * 60,
        });

        dispatch(
          setAlert({
            message: json?.code
              ? accountLinkingMessage(json?.code, json?.message)
              : json?.message.endsWith(".")
                ? json?.message
                : json?.message + ".",
            color: "success",
            isError: false,
          })
        );

        const visits = 1;
        await nextSetCookie(
          "verify_resend_code",
          {
            lastShown: Date.now(),
            visits,
          },
          { maxAge: 30 }
        );
      } else if (
        REVERSE_CARD_STATUS[
          json?.responseCode as keyof typeof REVERSE_CARD_STATUS
        ] == "LP00"
      ) {
        dispatch(
          setAlert({
            message: json?.code
              ? accountLinkingMessage(json?.code, json?.message)
              : json?.message.endsWith(".")
                ? json?.message
                : json?.message + ".",
            color: "error",
            isError: false,
          })
        );
        return router.push("/");
      } else {
        return router.push("/");
      }
    } catch {
      dispatch(
        setAlert({
          message: "Something went wrong. Please try again later.",
          color: "error",
          isError: true,
        })
      );
      return router.push("/");
    } finally {
      setSendCodeRequest(true);
    }
  };

  const checkLoggedUser = async () => {
    if (isLoaded && gigya) {
      const response: any = await isAuthorized();
      if (response === null) {
        loadLogin("login");
        return;
      } else {
        setLoading(false);
        if (["LP03", "LP00"].includes(userSession?.scene?.enrollmentStatus)) {
          router.push("/");
          return;
        }
        if (response?.data?.scene?.linkedStatus) {
          setSceneLinked(true);
        } else {
          setSceneLinked(false);
          if (!nextGetCookie("verify_code_req") && sendCodeRequest === true) {
            sendVerifyCode(response);
          }
        }
      }
    }
  };

  useEffect(() => {
    checkLoggedUser();
  }, [gigya, isLoaded, loading, sendCodeRequest]);

  return loading ? (
    <Loader />
  ) : (
    <>
      <SiteContainer>
        <Row>
          <Columns>
            <BreadcrumbWrapper breadcrumbList={breadcrumb} />
          </Columns>
        </Row>
      </SiteContainer>
      {sceneLinked ? (
        <VerifyCardThankYou />
      ) : (
        <VerifyCard
          setSceneLinked={setSceneLinked}
          resendDisabled={resendDisabled}
          setResendDisabled={setResendDisabled}
        />
      )}
    </>
  );
}
