"use client";
import React from "react";
import {
  Text,
  Button,
  Dialog,
  DialogBody,
  DialogFooter,
  DialogHeader,
  Input,
} from "@dxp-feed/ui";
import {
  useAppDispatch,
  useEffect,
  useRef,
  useState,
} from "@/utils/hooks/reactUseCustomHooks";
// import { sendEmailAction } from "@/utils/redux/sendMail/actions";
import { printPDFs } from "@/helpers/shoppingListHelper";
import ProductPrint from "../ProductPrint";
// import EmailTemplateList from "./Emailtemplate";

const ShareManageList = ({
  onStatusChange,
  name,
  products,
  custom,
  filterType,
  resetProductsData,
  shoppingList,
}: any) => {
  const [isModalOpen, setIsModalOpen] = useState(onStatusChange.status);
  const [error, setError] = useState(false);
  const openModal = () => setIsModalOpen(true);
  const closeModal = () => {
    onStatusChange.status = false;
    setIsModalOpen(false);
    if (resetProductsData) {
      resetProductsData();
    }
  };
  const dispatch = useAppDispatch();
  const [recipientMail, setRecipientMail] = useState<string>("");
  const [emailPdfContent, setEmailPdfContent] = useState("");
  const [isButtonClicked, setIsButtonClicked] = useState(false);

  const contentRef = useRef<HTMLDivElement>(null);
  const filterOptions = [
    { optionname: "By Department", optionval: "byDepartment" },
    { optionname: "Price (High to Low)", optionval: "priceHightoLow" },
    { optionname: "Price (Low to High)", optionval: "priceLowToHigh" },
    { optionname: "Alphabetical", optionval: "alphabatical" },
  ];

  const getOptionName = (optionval: string) => {
    const matchedOption = filterOptions.find(
      (option) => option.optionval === optionval
    );
    return matchedOption ? matchedOption.optionname : filterType; // Return null if no match is found
  };
  useEffect(() => {
    if (onStatusChange.status) {
      openModal();
    }
    fetchProductData();
  }, [onStatusChange, name]);

  const generatePdfWrapper = (): Promise<string> => {
    return new Promise((resolve, reject) => {
      try {
        // Wrap setTimeout in Promise
        setTimeout(() => {
          printPDFs(
            products,
            shoppingList?.shoppingListProducts,
            name,
            getOptionName(filterType) ?? "By Department",
            "share", "", ""
          )
            .then((response: unknown) => {
              console.log("PDF generation complete.");
              resolve(response as string); // Resolve with the PDF content
            })
            .catch((error) => {
              console.error("Error generating PDF:", error);
              reject(error);
            });
        }, 500);
      } catch (error) {
        console.log("Error", error);
        reject(error);
      }
    });
  };

  const fetchProductData = async () => {
    try {
      // const element = contentRef.current;
      const pdfContent = await generatePdfWrapper();
      setEmailPdfContent(pdfContent);
      console.log("PDF ready for email");
      // setTimeout(async () => {
      //  await printPDF(element, "share").then((response: unknown) => {
      //     setEmailPdfContent(response as string)
      //     console.log('PDF generation complete.');
      //   }).catch(error => {
      //     console.error('Error generating PDF:', error);
      //   });

      // }, 500);
    } catch (error) {
      console.log("Error", error);
    }
  };

  // const sendEmail = async () => {
  //   const emailHtml = renderToString( <EmailTemplateList
  //     ref={contentRef}
  //     customListItems={custom}
  //     products={products}
  //     listName={name}
  //     filterType={filterType ?? "ByDepartment"}
  //     />);

  //   try{
  //     setIsButtonClicked(true)
  //     if (typeof name !== "string") {
  //       return "";
  //     }
  //     name = name.replaceAll(" ", "-").toLowerCase();
  //     const fileName = `${name}.pdf`;
  //     if (recipientMail) {
  //       const payload: any = {
  //         to: recipientMail,
  //         subject: "Subject - SobeysDXP",
  //         text: "Email Content- Sobeys-DXP",
  //         attachment: {
  //           filename: fileName,
  //           path: emailPdfContent,
  //         },
  //       };

  //      // await dispatch(sendEmailAction(payload));
  //       onStatusChange.status = false;
  //       closeModal();
  //       if(resetProductsData){
  //         resetProductsData();
  //       }
  //       addDataLayerShareList({
  //         event: "button_click",
  //         click_text: "share_list",
  //         list_name: name,
  //         page_title: document.title,
  //       });
  //     }
  //   }catch (err) {

  //   }finally {
  //     setIsButtonClicked(false)
  //   }
  // };

  return (
    <>
      <Dialog
        isOpen={isModalOpen}
        onClose={closeModal}
        className="px-0 py-4 max-w-[432px] md:max-w-[464px]"
        positionClass="px-5"
      >
        <DialogHeader className="items-start pb-4 px-6 border-0">
          <Text as="h2" className="text-base font-bold text-brandBlack pr-4">
            Email your shopping list
          </Text>
          <Button
            className="text-gray-500 font-bold text-lg"
            onClick={closeModal}
            aria-label="Close modal"
            variant="icon"
            size="none"
          >
            <Text
              as="span"
              className="icon-close text-grey950 text-[14px] w-[24px] h-[24px]"
            ></Text>
          </Button>
        </DialogHeader>
        <DialogBody className="px-6 py-0">
          <Text as="p" className="text-body text-brandBlack mb-4">
            You can send your shopping list to yourself, a friend, or family
            member. Please share only with those you have a personal
            relationship with.
          </Text>
          <Text as="p" className="font-normal text-body mb-1">
            <label htmlFor="emailListInput">Recipent email</label>
          </Text>
          <Input
            id="emailListInput"
            name="emailListInput"
            onChange={(e) => {
              setRecipientMail(e.target.value);
              setError(!e.target.checkValidity());
            }}
            type="email"
            placeholder="Enter your recipient email"
            className="w-full h-14 border-grey350 rounded py-1 mb-1 placeholder:text-brandBlack focus-visible:outline-brandBlack "
          />
          {error && (
            <p className="text-red-500 text-sm">Invalid email format!</p>
          )}
          <Text as="p" className="text-sm text-grey950 pb-4 px-4">
            This email won’t be used for promotions or other communications.
          </Text>
        </DialogBody>
        <DialogFooter className="border-0 px-6">
          <Button
            className="text-body text-brandSecondary font-bold underline mr-5 rounded-none"
            onClick={closeModal}
            aria-label="Click here to cancel"
            variant="icon"
            size="none"
          >
            Cancel
          </Button>

          {/* <Button
          onClick={sendEmail}
          className="w-auto h-[40px] !text-body text-brandWhite font-normal !px-[24px] !rounded-[100px] flex-auto sm:flex-none"
          aria-label="Click here to send"
          disabled={error || recipientMail.length==0 || isButtonClicked}
        >
          Share
        </Button> */}
        </DialogFooter>
      </Dialog>
      <div style={{ display: "none" }}>
        <ProductPrint
          ref={contentRef}
          customListItems={custom}
          products={products}
          listName={name}
          filterType={filterType ?? "ByDepartment"}
        />
      </div>
    </>
  );
};

export default ShareManageList;
 