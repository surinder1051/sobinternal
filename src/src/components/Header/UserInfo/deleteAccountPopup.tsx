"use client";
import { useGigyaAccountInfo } from "@/helpers/gigyaCentralSsoHook";
import { useGigya } from "@dxp-feed/gigya";
import {
  Dialog,
  DialogHeader,
  DialogBody,
  Box,
  Button,
  Text,
} from "@dxp-feed/ui";
import Link from "@/components/Link";
import { useRouter } from "next/navigation";
import { Dispatch, SetStateAction } from "react";

export default function DeleteAccountPopup({
  isOpen,
  setIsOpen,
}: {
  isOpen: boolean;
  setIsOpen: Dispatch<SetStateAction<boolean>>;
}) {
  const router = useRouter();
  const { gigya, isLoaded } = useGigya();

  const gigyaToken = useGigyaAccountInfo();

  return (
    <Dialog
      isOpen={isOpen}
      onClose={() => {
        setIsOpen(false);
      }}
      className="max-w-[464px] outline-none mx-6 py-4 relative"
    >
      <DialogHeader className="!items-start">
        <h2 className="text-base font-bold max-w-[262px]">
          Are you sure you want to delete your account?
        </h2>
        <button
          onClick={() => {
            setIsOpen(false);
          }}
          aria-label={"close"}
          className="!text-brandBlack text-xl hover:text-gray-800 "
        >
          ✕
        </button>
      </DialogHeader>
      <DialogBody className="pb-0">
        <Text as="p" className="text-body">
          This will permanently delete your account and cannot be undone. By
          deleting, your personal data, preferences, saved content may be
          deleted permanently.
        </Text>
        <Box className="flex items-center justify-end gap-4 pt-4">
          <Link
            href="#"
            className="text-[14px] text-brandSecondary underline font-bold"
            onClick={() => {
              setIsOpen(false);
            }}
          >
            Cancel
          </Link>
          <Button
            className="font-normal px-6 text-[14px]"
            aria-label={`Yes, I&apos;m sure`}
            onClick={async () => {
              if (isLoaded) {
                const token = await gigyaToken();
                const url = new URL(
                  process.env.NEXT_PUBLIC_ACCOUNT_DELETION_REDIRECT || ""
                );

                const params = new URLSearchParams({
                  banner:
                    process.env.NEXT_PUBLIC_DEFAULT_BANNER?.toLowerCase() ?? "",
                  lang: "en",
                  id_token: token?.idToken ?? "",
                });

                url.search = params.toString();

                router.push(url.toString());
              }
            }}
          >
            Yes, I&apos;m sure
          </Button>
        </Box>
      </DialogBody>
    </Dialog>
  );
}
