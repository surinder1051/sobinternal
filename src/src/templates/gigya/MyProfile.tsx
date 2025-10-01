/* eslint-disable @typescript-eslint/no-floating-promises */
"use client";
import { useEffect, useState, useMemo, useRef } from "react";
import { ScreenSetComponent, useGigya } from "@dxp-feed/gigya";
import { GigyaScreenSet } from "@/utils/constant";
import { Box } from "@dxp-feed/ui/Box";
import BreadcrumbWrapper from "@/components/Breadcrumb";
import { useLogin } from "@/helpers/useCommonFunctions";
import { getFromLocalStorage } from "@/helpers/storageHelper";
import { useAppSelector } from "@/utils/hooks/reactUseCustomHooks";
import Link from "@/components/Link";
import DeleteAccountPopup from "@/components/Header/UserInfo/deleteAccountPopup";
import { Columns, Row } from "@dxp-feed/ui";
import { SiteContainer } from "@/components/Container";
import { useDispatch } from "react-redux";
import { setRenderMemo } from "@/utils/redux/gigya";

export default function Wrapper() {
  const { gigya, isLoaded } = useGigya();
  const [ableToLoad, setAbleToLoad] = useState(false);
  const { loadLogin } = useLogin();
  const region = getFromLocalStorage("storeRegion");
  const [deleteDialog, setDeleteDialog] = useState(false);
  const { loggedIn, isLoading, renderMemoProfile } = useAppSelector(
    (state) => state.gigyaslice
  );
  const [showDeleteButton, setShowDeleteButton] = useState(false);
  const dispatch = useDispatch();

  const observerRef = useRef<MutationObserver | null>(null);

  useEffect(() => {
    if (isLoaded && gigya && !isLoading) {
      if (loggedIn === false) {
        loadLogin("login");
      } else if (loggedIn === true) {
        setAbleToLoad(true);
      }
    }
  }, [loggedIn, isLoaded, gigya]);

  useEffect(() => {
    if (ableToLoad != false) {
      const observer = new MutationObserver((mutationsList) => {
        observerRef.current = observer;

        for (const mutation of mutationsList) {
          if (mutation.type === "childList" || mutation.type === "attributes") {
            mutation.addedNodes.forEach((node) => {
              if (node instanceof HTMLElement) {
                const foundScreen = node.querySelector(
                  "#gigya-update-profile-screen, #gigya-user-activated-tfa-register-screen, #gigya-change-password-screen, #gigya-tfa-edit-screen"
                );
                if (foundScreen) {
                  if (foundScreen.id === "gigya-update-profile-screen") {
                    setShowDeleteButton(true);
                  } else if (
                    foundScreen.id ===
                      "gigya-user-activated-tfa-register-screen" ||
                    foundScreen.id === "gigya-change-password-screen"
                  ) {
                    const selectElementLabel = document.getElementsByClassName(
                      "gig-tfa-label"
                    )[0] as HTMLSelectElement;
                    if (selectElementLabel) {
                      selectElementLabel.style.display = "none";
                    }
                    setShowDeleteButton(false);
                  } else if (foundScreen.id === "gigya-tfa-edit-screen") {
                    setShowDeleteButton(false);
                  }
                }
              }
            });
          }
        }
      });

      observer.observe(document.body, {
        childList: true,
        subtree: true,
        attributes: true,
      });

      return () => {
        observer.disconnect();
      };
    }
  }, [ableToLoad]);

  const breadcrumb = [
    { text: "Home", href: "/" },
    { text: "Profile Update", href: null },
  ];

  const screenSetMemoized = useMemo(() => {
    if (renderMemoProfile) {
      dispatch(setRenderMemo({ renderMemoProfile: false }));
    }
    return (
      !renderMemoProfile && (
        <ScreenSetComponent
          componentId={"profile-container"}
          screenset={GigyaScreenSet.profile.screenset}
          page={GigyaScreenSet.profile.page}
          context={{
            region:
              region || (process.env.NEXT_PUBLIC_DEFAULT_REGION as string),
            brand: process.env.NEXT_PUBLIC_DEFAULT_BRAND as string,
            lang: process.env.NEXT_PUBLIC_DEFAULT_LOCALE as string,
            homeBanner: process.env.NEXT_PUBLIC_DEFAULT_HOME_BANNER as string,
            locale: process.env.NEXT_PUBLIC_DEFAULT_LOCALE as string,
          }}
        />
      )
    );
  }, [ableToLoad, region, renderMemoProfile]);

  return (
    <>
      <SiteContainer>
        <Row>
          <Columns className="col-12">
            <BreadcrumbWrapper breadcrumbList={breadcrumb} />
          </Columns>
        </Row>
      </SiteContainer>
      <Box
        as="div"
        className="common-gigya gigya-profile pt-4 pb-12 lgs:w-[558px] m-auto relative px-6"
      >
        {screenSetMemoized}
        {showDeleteButton ? (
          <Box className="absolute lgs:right-12 right-6 bottom-12 text-brandSecondary font-bold text-body underline z-10">
            <Link
              href="#"
              onClick={(event) => {
                event.preventDefault();
                setDeleteDialog(true);
              }}
            >
              Delete Account
            </Link>
          </Box>
        ) : (
          <></>
        )}
        <DeleteAccountPopup isOpen={deleteDialog} setIsOpen={setDeleteDialog} />
      </Box>
    </>
  );
}
