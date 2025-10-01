"use client";
import { Dialog, DialogHeader, DialogBody } from "@dxp-feed/ui/Dialog";
import { Text } from "@dxp-feed/ui/Text";
import { Box } from "@dxp-feed/ui/Box";
import ImageWrapper from "@/components/ImageWrapper";
import Link from "@/components/Link";
import {
  useAppDispatch,
  useAppSelector,
} from "@/utils/hooks/reactUseCustomHooks";
import { sceneStatesTrigger } from "@/utils/redux/gigya/scene";
import { addDataLayer } from "@/helpers/dataLayer";
import { handlePopupClose } from "@/helpers/sceneCardFunctions";
import { setGhostCard } from "@/utils/redux/gigya/ghostCard/index";
import { Button } from "@dxp-feed/ui";

const GhostCardPopup = () => {
  const { popupType } = useAppSelector((state) => state.sceneSlice);
  const dispatch = useAppDispatch();

  const closeDialog = () => {
    dispatch(
      sceneStatesTrigger({
        popupType: "",
        suppression: false,
      })
    );
  };

  return (
    <Dialog
      isOpen={popupType == "ghostCard"}
      onClose={closeDialog}
      className="xs:max-w-[464px] max-w-full xs:w-full w-[90%] outline-none mx-6"
      closeOnOverlayClick={false}
    >
      <DialogHeader className="justify-end">
        <Button
          className="text-brandBlack text-2xl hover:text-gray-800 !bg-brandWhite !before:hidden !border-0 !hover:border-0 !focus:border-0 !hover:bg-brandWhite !focus:bg-brandWhite focus:text-brandBlack"
          onClick={() => {
            dispatch(setGhostCard(true));
            handlePopupClose({
              cookie: "ghost_suppress",
              suppressType: "hard",
            });
            closeDialog();
            document.body.style.touchAction = "";
          }}
          aria-label="Close Modal"
        >
          <Text as="span" className="icon-close flex w-4 text-base" />
        </Button>
      </DialogHeader>
      <DialogBody className="pb-0">
        <Box className="w-full flex justify-center pb-6">
          <ImageWrapper
            src="/scene-card-vertical.jpg"
            className="object-cover "
            alt="scene card vertical"
            width={134}
            height={160}
            style={{ objectFit: "cover" }}
          />
        </Box>
        <h2 className="xs:text-xl text-base font-sans text-center font-bold">
          Looks like this is a new Scene+ card
        </h2>
        <Text as="p" className="text-body text-center font-normal">
          Register your Scene+ card to add it to your account.
        </Text>
        <Box className="sm:flex grid gap-4 py-6">
          <Button
            className="buttonSelectStore text-[14px] !px-6 !py-[6px] !min-h-10 !border-[1px] !border-[#C4C4C4] sm:!w-[182px] !w-full focus:!text-brandWhite"
            type="submit"
            variant="outline"
            onClick={() => {
              handlePopupClose({
                cookie: "ghost_suppress",
                suppressType: "soft",
              });
              closeDialog();
            }}
            aria-label="Remind Me Later"
          >
            Remind Me Later
          </Button>
          <Button
            className="buttonDirection !text-[14px] !px-6  flex gap-3 justify-center items-center sm:!w-auto !w-full sm:mt-0 mt-4 !border-[1px]  !border-[#003D2A] focus:!text-[#003D2A]"
            type="submit"
            asChild
          >
            <Link
              href={process.env.NEXT_PUBLIC_REGISTER_SCENE_CARD_LINK || ""}
              className="!text-[14px] !pl-6 !pr-4 !min-h-10 !py-[6px] [&>.icon-third-party:before]:hover:text-brandSecondary [&>.icon-third-party:before]:focus:text-brandSecondary"
              onClick={() => {
                // addDataLayer({
                //   event: "scene_registration",
                //   click_text: "Register Scene+ Card",
                //   click_url: "step_1",
                //   page_title:
                //     typeof window != "undefined" ? document?.title : "",
                // });
              }}
              target="_blank"
            >
              Register Scene+ Card
              <Text
                  as="span"
                  className="icon-third-party flex w-4 h-4 ml-2 text-brandWhite text-base"
                />
            </Link>
          </Button>
        </Box>
        <Text as="p" className="text-body text-center">
          Having trouble?{" "}
          <Link
            href={process.env.NEXT_PUBLIC_SCENE_SUPPORT_LINK || ""}
            className="text-body font-semibold text-[#003D2A] pb-6 underline"
            target="_blank"
          >
            Contact Scene+ Support
          </Link>
        </Text>
      </DialogBody>
    </Dialog>
  );
};

export default GhostCardPopup;
