import React, { useState, useEffect } from "react";
import { useAppSelector, useRef } from "@/utils/hooks/reactUseCustomHooks";
import { Box } from "@dxp-feed/ui/Box";
import { Text } from "@dxp-feed/ui/Text";
import Link from "@/components/Link";
import { useGigya } from "@dxp-feed/gigya";
import { Toast } from "@dxp-feed/ui/Toast";
import { useLogin } from "@/helpers/useCommonFunctions";
import { useRouter, useSearchParams } from "next/navigation";
import { addDataLayer } from "@/helpers/dataLayer";
import { Button } from "@dxp-feed/ui";
import { sendSalesforceInteraction } from "@/helpers/cdnSdk";
import { getUTMParameter } from "@/helpers/getUTMParameters";
import { accountLinkingMessage } from "@/helpers/sceneAccountLinkingMessage";
import { useAppDispatch } from "@/utils/hooks/reactUseCustomHooks";
import { RenderHTML } from "@/helpers/ServerFuncytions";

import {
  setCookie as nextSetCookie,
  getCookie as nextGetCookie,
  deleteCookie as nextDeleteCookie,
} from "cookies-next";
import { encrypt } from "@/utils/encrypt";
import { generateNonce } from "@/helpers/noncehelper";
import { setLogoutUser } from "@/utils/redux/gigya/logout/index";
import { accountCodeVerification } from "@/services/newRelic";
import { flushToken, useGigyaAccountInfo } from "@/helpers/gigyaCentralSsoHook";

interface verifyCardProps {
  setSceneLinked: React.Dispatch<React.SetStateAction<boolean>>;
  resendDisabled: boolean;
  setResendDisabled: React.Dispatch<React.SetStateAction<boolean>>;
}
const VerifyCard: React.FC<verifyCardProps> = ({
  setSceneLinked,
  resendDisabled,
  setResendDisabled,
}) => {
  const inputRefs = useRef<any>([]);
  const searchParams = useSearchParams();
  const router = useRouter();
  const [apiLoader, setApiLoader] = useState(false);
  const userSession = useAppSelector((state) => state.gigyaslice);
  const { gigya, isLoaded } = useGigya();
  const [hasAlert, setHasAlert] = useState<{
    message: string;
    color: string;
    isError?: boolean;
  } | null>(null);
  const { loadLogin } = useLogin();
  const [attempts, setAttempts] = useState(3);
  const [submitDisabled, setSubmitDisabled] = useState(false);
  const [countdown, setCountdown] = useState(30);
  const [errorMessage, setErrorMessage] = useState("");
  const dispatch = useAppDispatch();
  const getGigyaToken = useGigyaAccountInfo();

  useEffect(() => {
    const codeCookie = nextGetCookie("verify_resend_code");
    const savedCountdown = Number(
      localStorage.getItem("verify_code_countdown")
    );

    if (savedCountdown && savedCountdown > 0) {
      setResendDisabled(true);
      setCountdown(savedCountdown);
    }

    if (resendDisabled) {
      const timer = setInterval(() => {
        setCountdown((prev) => {
          if (prev === 1) {
            clearInterval(timer);
            setResendDisabled(false);
            localStorage.setItem("verify_code_countdown", "0");
            nextDeleteCookie("verify_resend_code");
            return 0;
          }
          const newCountdown = prev - 1;
          localStorage.setItem("verify_code_countdown", String(newCountdown));
          return newCountdown;
        });
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [resendDisabled]);

  const handleSceneCardVerification = async (
    e: React.MouseEvent<HTMLButtonElement>
  ) => {
    setHasAlert(null);
    const verificationCode = inputRefs.current
      .map((input: any) => input.value)
      .join("");

    if (verificationCode.length < 6) {
      setErrorMessage("Please enter a 6 digit number.");
      return;
    } else {
      setErrorMessage("");
    }
    setSubmitDisabled(true);
    setApiLoader(true);

    const response = await getGigyaToken();

    if (response === null) {
      loadLogin("login");
    } else {
      try {
        const data = encrypt(
          JSON.stringify({
            accountVerificationCode: verificationCode,
          })
        );
        const request = await fetch("/api/services/verifyCode", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${encrypt(crypto.randomUUID()).toUpperCase()}`,
            focus: response.idToken,
            "x-nonce-token": generateNonce(),
          },
          body: JSON.stringify({ data }),
        });
        const json = await request.json();
        if (request?.status === 439) {
          setHasAlert({
            message: json?.message,
            color: "error",
            isError: true,
          });
          dispatch(setLogoutUser(true));
          return;
        }
        if (!json.status) {
          addDataLayer({
            event: "card_verification",
            click_text: "verify_card",
            click_url: "failure",
            page_title: document.title,
          });
          addDataLayer({
            event: "scene_registration",
            click_text: "failure",
            click_url: "step_3",
            page_title: typeof window != "undefined" ? document?.title : "",
          });
          sendSalesforceInteraction({
            name: "cardVerification",
            event: "cardVerification",
            banner: process.env.NEXT_PUBLIC_MERCHANT_IDENTIFIER,
            isAnonymous: userSession.uid ? 0 : 1,
            gigyaUid: userSession.uid || "",
            status: "failure",
            cardVerification: "failure",
            utmSource: getUTMParameter("utm_source"),
            utmMedium: getUTMParameter("utm_medium"),
            utmCampaign: getUTMParameter("utm_campaign"),
          });
          accountCodeVerification(userSession.uid as string, "failure"); // newrelic event
          setAttempts((prev) => prev - 1);
          setHasAlert({
            message:
              "The account verification code entered does not match the account verification code sent to the customer.",
            color: "error",
            isError: true,
          });
          if (attempts - 1 === 0) {
            setHasAlert({
              message: "Maximum attempts reached. Please request a new code.",
              color: "error",
              isError: true,
            });
          }
          return;
        }

        // setHasAlert({
        //   message: json.message,
        //   color: "success",
        //   isError: false,
        // });
        addDataLayer({
          event: "card_verification",
          click_text: "verify_card",
          click_url: "success",
          page_title: document.title,
        });
        addDataLayer({
          event: "scene_registration",
          click_text: "success",
          click_url: "step_3",
          page_title: document.title,
        });
        sendSalesforceInteraction({
          name: "cardVerification",
          event: "cardVerification",
          banner: process.env.NEXT_PUBLIC_MERCHANT_IDENTIFIER,
          isAnonymous: userSession.uid ? 0 : 1,
          gigyaUid: userSession.uid || "",
          status: "success",
          cardVerification: "success",
          utmSource: getUTMParameter("utm_source"),
          utmMedium: getUTMParameter("utm_medium"),
          utmCampaign: getUTMParameter("utm_campaign"),
        });
        accountCodeVerification(userSession.uid as string, "success"); // newrelic event
        flushToken();
        const redirectUrl = searchParams.get("redirectUrl");
        router.push(
          `/verify-card${redirectUrl?.length ? `?redirectUrl=${redirectUrl}` : ""}`
        );
        setSceneLinked(true);
      } catch {
        setHasAlert({
          message: "Something went wrong. Please try again later.",
          color: "error",
          isError: true,
        });
      } finally {
        setApiLoader(false);
        // clearInputs();
        setSubmitDisabled(false);
      }
    }
  };

  const handleResendCode = async () => {
    if (resendDisabled) return;
    setCountdown(30);
    setHasAlert(null);
    setResendDisabled(true);
    setApiLoader(true);

    const visits = 1;
    await nextSetCookie(
      "verify_resend_code",
      { lastShown: Date.now(), visits },
      { maxAge: 30 }
    );

    const response = await getGigyaToken();
    try {
      const request = await fetch("/api/services/resendCode", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${encrypt(crypto.randomUUID()).toUpperCase()}`,
          focus: response.idToken,
          "x-nonce-token": generateNonce(),
        },
        body: JSON.stringify({}),
      });

      const json = await request.json();
      if (request?.status === 439) {
        setHasAlert({
          message: json?.message,
          color: "error",
          isError: true,
        });
        dispatch(setLogoutUser(true));
        return;
      }
      if (!json.status) {
        setHasAlert({
          message: json?.message.endsWith(".")
            ? json?.message
            : json?.message + ".",
          color: "error",
          isError: true,
        });
        return;
      }

      setAttempts(3);
      setHasAlert({
        message: json?.message.endsWith(".")
          ? json?.message
          : json?.message + ".",
        color: "success",
        isError: false,
      });
    } catch {
      setHasAlert({
        message: "Something went wrong. Please try again later.",
        color: "error",
        isError: true,
      });
    } finally {
      setApiLoader(false);
      setTimeout(() => {
        setHasAlert(null);
      }, 5000);
      // clearInputs();
    }
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    index: number
  ) => {
    const nextInput = inputRefs.current[index + 1];
    const prevInput = inputRefs.current[index - 1];

    if (e.target.value.length === 1 && nextInput) {
      nextInput.focus();
    } else if (e.target.value.length === 0 && prevInput) {
      prevInput.focus();
    }
  };

  const handleKeyUp = () => {
    const enteredCode = inputRefs.current
      .map((input: any) => input?.value)
      .join("");
    if (enteredCode.length < 6) {
      setErrorMessage("Please enter a 6 digit number.");
    } else {
      setErrorMessage("");
    }
  };

  return (
    <Box className="pt-6 pb-12 lgs:max-w-[464px] lgs:px-0 2md:px-12 px-6 m-auto text-center">
      {hasAlert && (
        <Toast
          message={
            <span>{RenderHTML(hasAlert?.message)}</span>
          }
          onClose={() => setHasAlert(null)}
          position="top"
          bgColor={hasAlert?.color}
          autoCloseDuration={7000}
          className="max-w-[935px] lgs:w-full w-[90%]  z-[999] font-normal text-body md:top-[120px] top-[124px] px-4 py-[14px]"
        />
      )}
      <h1 className="text-3xl border-b-4 border-brandSecondary text-center pb-4 mb-6 font-sans font-extrabold">
        Verify Your Scene+ Account
      </h1>
      <Text as="p" className="text-body pb-4 text-center">
        Enter the verification code sent to your Scene+ account email.
      </Text>
      <Box className="flex justify-center space-x-4">
        {Array.from({ length: 6 }).map((_, index) => (
          <input
            key={index}
            ref={(el) => (inputRefs.current[index] = el)}
            type="text"
            inputMode="numeric"
            maxLength={1}
            className="xs:w-12 3xs:w-10 w-8 h-16 text-base text-center border-b-[1px] border-gray-300"
            aria-label={`Verification code input ${index + 1}`}
            onChange={(e) => handleInputChange(e, index)}
            onInput={(e) => {
              const inputElement = e.target as HTMLInputElement;
              inputElement.value = inputElement.value.replace(/[^0-9]/g, "");
            }}
            onKeyUp={handleKeyUp}
            onBlur={() => {
              setErrorMessage("");
            }}
          />
        ))}
      </Box>
      {errorMessage && (
        <p className="text-sm w-full text-brandError absolute mt-1  left-1/2 -translate-x-1/2 ">
          {errorMessage}
        </p>
      )}
      <Box className="flex justify-center items-center pt-8 py-6">
        <Button
          onClick={handleSceneCardVerification}
          disabled={submitDisabled}
          aria-label="Submit Code"
          className={`w-auto !text-body min-h-10 ${submitDisabled && "hover:text-brandBlack"}`}
        >
          Submit Code
        </Button>
      </Box>
      <Box className="flex justify-center items-center pb-6">
        <Button
          variant="outline"
          className={`w-auto !text-body min-h-10 ${resendDisabled && "!text-brandBlack"}`}
          onClick={handleResendCode}
          aria-label={
            resendDisabled
              ? `Resend in ${countdown}s`
              : `Didn’t receive code? Resend.`
          }
          disabled={resendDisabled}
        >
          {resendDisabled
            ? `Resend in ${countdown}s`
            : `Didn’t receive code? Resend.`}
        </Button>
      </Box>
      <Text as="p" className="text-body text-center">
        Having trouble?{" "}
        <Link
          href={process.env.NEXT_PUBLIC_SCENE_SUPPORT_LINK || ""}
          className="text-body font-semibold text-brandSecondary pb-6 underline"
          target="_blank"
        >
          Contact Scene+ support
        </Link>
      </Text>
    </Box>
  );
};

export default VerifyCard;
