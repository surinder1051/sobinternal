"use client";
import { Box } from "@dxp-feed/ui/Box";
import { SiteContainer } from "@/components/Container";
import { RenderHTML } from "@/helpers/ServerFuncytions";
import {
  useAppDispatch,
  useEffect,
  useRef,
  useState,
} from "@/utils/hooks/reactUseCustomHooks";
import { encryptObject, generateNonce } from "@/helpers/noncehelper";
import "@/styles/contestform.css";
import axios from "axios";
import { fetchSafeJson } from "@/utils/apiResponse";
import ToastMessage from "@/templates/common/ToastMessage";
import { setToastMessage } from "@/utils/redux/recipes/toastMessageSlice";

const Description = ({ props }: any) => {
  const formRef = useRef<HTMLDivElement | null>(null);
  const [validation, setValidation] = useState<any>({});
  const dispatch = useAppDispatch();
  useEffect(() => {
    const form = formRef.current;

    const handleInput = (e: any) => {
      e.preventDefault();
      setValidation({});
    };

    const handleFormSubmit = async (e: any) => {
      e.preventDefault();

      const formData = new FormData(e.target);
      const FinalData: Record<string, string> = {};
      formData.forEach((value, key) => {
        if (value === "on") {
          FinalData[key] = "true";
        } else {
          FinalData[key] = value.toString();
        }
      });

      try {
        const response = await axios.post("/api/contest", FinalData, {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${encryptObject({ encrypt: crypto.randomUUID() }).toUpperCase()}`,
            "x-nonce-token": generateNonce(),
          },
        });
        const res = await fetchSafeJson(response?.data);

        if (res?.response?.status === 422) {
          dispatch(
            setToastMessage({
              message: res?.response?.details[0]?.message || "",
              status: "error",
              color: "error",
            })
          );
        } else {
          if (res) {
            dispatch(
              setToastMessage({
                message:
                  props?.success_message ||
                  "Contest has been successfully submited",
                status: "success",
                color: "success",
              })
            );
          }
          if (form) {
            const formElement = form.querySelector("form");
            if (formElement) {
              formElement.reset();
            }
          }
        }
      } catch (error: any) {
        if (!error.success) {
          const messages = error.response?.data?.error?.map(
            (err: any) => err.message
          );
          setValidation(messages[0]);
        }
      }
    };

    if (form) {
      form.addEventListener("submit", handleFormSubmit);
      form.addEventListener("change", handleInput);
    }

    return () => {
      if (form) {
        form.removeEventListener("submit", handleFormSubmit);
        form.removeEventListener("change", handleInput);
      }
    };
  }, []);
  return (
    <SiteContainer className="max-w-[1286px] mx-auto">
      <ToastMessage />
      {props?.text && (
        <Box
          as="div"
          className="lg:pb-12 pb-6 font-body [&>ul>li>a]:text-brandSecondary [&>ul>li>a]:underline hover:[&>ul>li>a]:no-underline space-y-4 [&>p>a]:underline hover:[&>p>a]:no-underline [&>p>a]:text-brandSecondary [&>table>tbody>tr>td>a]:underline hover:[&>table>tbody>tr>td>a]:no-underline [&>table>tbody>tr>td>a]:text-brandSecondary [&>p>b]:inline-block [&>p>b]:mb-2 [&>table]:border [&>table]:border-grey350 first:[&>table>tbody>tr>td]:font-medium first:[&>table>tbody>tr]:bg-grey100 [&>table>tbody>tr]:border-b [&>table>tbody>tr]:border-dashed [&>table>tbody>tr]:border-grey350 first:[&>table>tbody>tr]:border-0 [&>table>tbody>tr>td]:p-4 empty:[&>p]:hidden [&>h2]:text-2xl [&>h2]:font-sans [&>h2]:font-extrabold [&>h3]:text-xl [&>h3]:font-bold [&>h3]:mb-4 [&>h3]:font-sans [&>h4]:text-md [&>ul]:list-disc [&>ul]:ms-5 [&>ol]:list-decimal [&>ol]:ms-5 [&>ul]:space-y-1 [&>ol]:space-y-4 marker:[&>ol>li]:text-base [&>p]:text-body"
        >
          {RenderHTML(props?.text)}
        </Box>
      )}
      {Object.keys(validation).length > 0 && <Box as="div">{validation}</Box>}
      {props?.description && (
        <Box as="div" ref={formRef}>
          {RenderHTML(props?.description)}
        </Box>
      )}
    </SiteContainer>
  );
};
export default Description;
