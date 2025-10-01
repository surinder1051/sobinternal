"use client";
import Link from "@/components/Link";
import { useState } from "@/utils/hooks/reactUseCustomHooks";
import { Box, Button, Columns, Row, Select, Text } from "@dxp-feed/ui";
import { formatProvinceList } from "../contactUsFunction";
import { useForm, SubmitHandler } from "react-hook-form";
import { useSelector } from "react-redux";
import { RootState } from "@/utils/redux/store";
import { IListStores } from "@/utils/redux/storeLocator";
import { constructAllFilterQuery } from "@/helpers/storeLocatorHelper";
import { ICompanyContactForm, FormInputs } from "@/utils/types/contactUs";
import StoreSelectionListingModal from "@/templates/contactUs/_components/StoreSelectionListingModal";
import ReCAPTCHA from "react-google-recaptcha";
import parse from "html-react-parser";
import { ALGOLIA_INDEXES } from "@/services/algolia/config";
import { algolia } from "@/services/algolia";
import { generateNonce } from "@/helpers/noncehelper";
import { ALGOLIA_ANALYTICS_TAGS } from "@/utils/constant";

interface Props {
  handleChange: (value: string) => void;
  scene: string;
  optionScene: string;
  contactformData: ICompanyContactForm;
}

export default function ContactUsForm({
  optionScene,
  scene,
  contactformData,
}: Readonly<Props>) {
  const [province, setProvince] = useState("");
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [isStoreSelectPopup, setIsStoreSelectPopup] = useState(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const selectedStore = useSelector(
    (state: RootState) => state.selectedStore.data as IListStores
  );
  const [listStore, setListStore] = useState<IListStores[]>([]);
  const [searchValue, setSearchValue] = useState("");
  const [newSelectedStore, setNewSelectedStore] = useState<IListStores | null>(
    null
  );
  const [recaptchaToken, setRecaptchaToken] = useState<string | null>(null);
  const [recaptchaError, setRecaptchaError] = useState<string | null>(null);

  const openDialog = () => setIsPopupOpen(true);
  const closeDialog = () => {
    setSearchValue("");
    setIsPopupOpen(false);
  };
  const provinceHandle = (value: string) => {
    setProvince(value);
    setValue(SFSC_IDs.province, value);
    clearErrors(SFSC_IDs.province);
  };
  const provinceList = formatProvinceList(contactformData?.provinceList);
  const SFSC_IDs = {
    first_name: "",
    last_name: "",
    email: "",
    phone: "",
    prefered_store: "",
    subject: "",
    description: "",
    issue_type: "",
    subtype: "",
    province: "",
    languageSale: "",
    storeIdSale: "",
    storeId: "",
    bannerSale: "",
    recordType: "",
  };
  const updateSFSCValuesForEnv = (env: string) => {
    switch (env) {
      case "Dev":
        SFSC_IDs.recordType = "0121U000000jvAV";
        SFSC_IDs.first_name = "00N1U00000VsCWE";
        SFSC_IDs.last_name = "00N1U00000VsCWL";
        SFSC_IDs.email = "00N1U00000VsCWB";
        SFSC_IDs.phone = "00N1U00000VsCWR";
        SFSC_IDs.prefered_store = "sf_prefered_store";
        SFSC_IDs.subject = "subject";
        SFSC_IDs.description = "description";
        SFSC_IDs.issue_type = "00N1U00000UlXji";
        SFSC_IDs.subtype = "00N1U00000UlXjp";
        SFSC_IDs.province = "00N1U00000VsApl";
        SFSC_IDs.languageSale = "00N1U00000VsCWK";
        SFSC_IDs.storeIdSale = "00N1U00000VmLlR";
        SFSC_IDs.storeId = "00N1U00000VmLlR";
        SFSC_IDs.bannerSale = "00N1U00000VsCW7";
        SFSC_IDs.recordType = "0121D000003RhOG";

        // SFSC_IDs.first_name = "00N1D00000NVLl2";
        // SFSC_IDs.last_name = "00N1D00000NVLlY";
        // SFSC_IDs.email = "00N1D00000NVLkz";
        // SFSC_IDs.phone = "phone";
        // SFSC_IDs.prefered_store = "sf_prefered_store";
        // SFSC_IDs.subject = "subject";
        // SFSC_IDs.description = "description";
        // SFSC_IDs.issue_type = "00N1D000005CCzV";
        // SFSC_IDs.subtype = "00N1D000005u8Yr";
        // SFSC_IDs.province = "province_select";
        // SFSC_IDs.languageSale = "00N1U00000VsCWK";
        // SFSC_IDs.storeIdSale = "00N1D00000BqR8T";
        // SFSC_IDs.storeId = "00N1D00000BqR8T";
        // SFSC_IDs.bannerSale = "00N1U00000VsCW7";
        break;
      case "Prod":
        SFSC_IDs.recordType = "0121U000000jvAV";
        SFSC_IDs.first_name = "00N1U00000VsCWE";
        SFSC_IDs.last_name = "00N1U00000VsCWL";
        SFSC_IDs.email = "00N1U00000VsCWB";
        SFSC_IDs.phone = "00N1U00000VsCWR";
        SFSC_IDs.prefered_store = "sf_prefered_store";
        SFSC_IDs.subject = "subject";
        SFSC_IDs.description = "description";
        SFSC_IDs.issue_type = "00N1U00000UlXji";
        SFSC_IDs.subtype = "00N1U00000UlXjp";
        SFSC_IDs.province = "00N1U00000VsApl";
        SFSC_IDs.languageSale = "00N1U00000VsCWK";
        SFSC_IDs.storeIdSale = "00N1U00000VmLlR";
        SFSC_IDs.storeId = "00N1U00000VmLlR";
        SFSC_IDs.bannerSale = "00N1U00000VsCW7";

        break;
      case "Qa":
      case "Stg":
        SFSC_IDs.recordType = "0121D000003RhOG";
        SFSC_IDs.first_name = "00N1D00000NVLl2";
        SFSC_IDs.last_name = "00N1D00000NVLlY";
        SFSC_IDs.email = "00N1D00000NVLkz";
        SFSC_IDs.phone = "phone";
        SFSC_IDs.prefered_store = "sf_prefered_store";
        SFSC_IDs.subject = "subject";
        SFSC_IDs.description = "description";
        SFSC_IDs.issue_type = "00N1D000005CCzV";
        SFSC_IDs.subtype = "00N1D000005u8Yr";
        SFSC_IDs.province = "province_select";
        SFSC_IDs.languageSale = "00N1D00000NVLlS";
        SFSC_IDs.storeIdSale = "00N1D00000BqR8T";
        SFSC_IDs.storeId = "00N1D00000BqR8T";
        SFSC_IDs.bannerSale = "00N1D00000NVLkX";

        break;
      default:
        updateSFSCValuesForEnv("Dev");
        break;
    }
  };

  // Initialize based on environment
  updateSFSCValuesForEnv(process.env.NEXT_PUBLIC_APP_ENV || "Dev");

  const {
    register,
    setValue,
    handleSubmit,
    clearErrors,
    formState: { errors },
  } = useForm<any>();

  const onSubmit: SubmitHandler<FormInputs> = async (data, event) => {
    event?.preventDefault();
    if (!recaptchaToken) {
      setRecaptchaError("Please complete the reCAPTCHA.");
      return;
    }
    const form = document.getElementById("form_enquiry") as HTMLFormElement;
    const url = form?.action;

    if (!url) {
      console.log("Form action URL is missing");
      return;
    }
    try {
      const urlExists = await fetch(`/api/contactUs?url=${url}`, {
        method: "GET",
        headers: {
          "x-nonce-token": generateNonce(),
        },
      });
      const jsonData = await urlExists.json();
      // console.log("jsonData", jsonData);
      if (jsonData?.success) {
        form.submit();
      } else {
        console.log("Something went wrong with the URL check");
      }
    } catch (e: unknown) {
      if (e instanceof Error) {
        console.log("Error during URL check:", e.message);
      } else {
        console.log("Unknown error during URL check:", e);
      }
    }
  };

  const handleSearchStores = async (searchValue: string) => {
    try {
      setIsStoreSelectPopup(true);
      const fetchedStores = await fetchStoreData(searchValue);
      setListStore(fetchedStores as IListStores[]);
    } catch (error) {
      console.log("error during fetching store", error);
    }
  };

  const fetchStoreData = async (query: string) => {
    try {
      setIsLoading(true);
      const storeData = await algolia.storeSearchByLatLng({
        lat: parseFloat(selectedStore._geoloc?.lat) || 0,
        lng: parseFloat(selectedStore._geoloc?.lng) || 0,
        query: query,
        indexName: ALGOLIA_INDEXES.STORES.PRIMARY_INDEX,
        hitsPerPage: 20,
        page: 0,
        filters: constructAllFilterQuery([], [], []),
        facets: ["departments.type", "address.province"],
        analyticsTags: ALGOLIA_ANALYTICS_TAGS,
      });
      return storeData.hits || [];
    } catch (error) {
      console.log("Error during geolocation:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const trimEdges = (value: string): string => {
    return value.replace(/^\s+|\s+$/g, "");
  };
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/^\s+/, "");
    setSearchValue(value);
  };
  const handleBlur = () => {
    setSearchValue((prev) => trimEdges(prev));
  };

  const handleSelectStore = async (store: IListStores) => {
    setIsStoreSelectPopup(false);
    setNewSelectedStore(store);
    setValue("storeLocation", store?.locationName ?? "");
    setSearchValue("");
    closeDialog();
  };
  const defaultStoreSelectHandle = () => {
    if (!newSelectedStore) {
      setNewSelectedStore(selectedStore);
    }
  };
  const handleClearSelectedLocation = async () => {
    setSearchValue("");
    return null;
  };
  const handleRecaptchaChange = (token: string | null) => {
    setRecaptchaToken(token);
    setRecaptchaError(null);
  };
  const clearSelectedStore = () => {
    setNewSelectedStore(null);
  };
  return (
    <>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="2md:mt-4"
        method="POST"
        id="form_enquiry"
        action={`${process.env.NEXT_PUBLIC_CONTACT_SFSC_ACTION}`}
      >
        <input type="hidden" name={`${SFSC_IDs.issue_type}`} value={scene} />
        <input type="hidden" name={`${SFSC_IDs.subtype}`} value={optionScene} />
        <input type="hidden" name={`${SFSC_IDs.province}`} value={province} />
        <input
          type="hidden"
          id="recordType"
          name="recordType"
          value={SFSC_IDs.recordType}
        />
        <input
          type="hidden"
          name={`${SFSC_IDs.languageSale}`}
          defaultValue={`${process.env.NEXT_PUBLIC_CONTACT_SFSC_LANGUAGE}`}
        />
        <input
          type="hidden"
          name={`${SFSC_IDs.bannerSale}`}
          defaultValue={`${process.env.NEXT_PUBLIC_CONTACT_SFSC_BANNER}`}
        />
        <input
          type="hidden"
          defaultValue={`${process.env.NEXT_PUBLIC_CONTACT_SFSC_REDIRECTURL}`}
          name="retURL"
        />
        <input
          type="hidden"
          name="debug"
          value={`${process.env.NEXT_PUBLIC_CONTACT_SFSC_DEBUG}`}
        />
        <input
          type="hidden"
          name="debugEmail"
          value={`${process.env.NEXT_PUBLIC_CONTACT_EMAIL}`}
        />
        <input
          name="orgid"
          type="hidden"
          value={`${process.env.NEXT_PUBLIC_CONTACT_SFSC_ORDIG}`}
        />
        <input type="hidden" id="external" name="external" value="1" />
        <Row className="mb-4">
          <Columns className="col-6 md:w-1/2 w-full md:mb-0 mb-4 md:!pr-2">
            <label
              htmlFor={`${SFSC_IDs.first_name}`}
              className="block text-body text-brandBlack mb-2"
            >
              {contactformData?.labelFirstname}
            </label>
            <input
              id={`${SFSC_IDs.first_name}`}
              type="text"
              placeholder={contactformData?.firstnameplaceholder}
              maxLength={30}
              className={`focus:outline-none font-light w-full px-4 border-[1px] border-solid text-base placeholder-brandBlack text-brandBlack rounded h-14 ${
                errors[SFSC_IDs.first_name]
                  ? "border-[--brandError]"
                  : "border-grey350"
              }`}
              {...register(`${SFSC_IDs.first_name}`, {
                required: "First Name is required.",
              })}
              onChange={(e) => {
                const trimmedValue = e.target.value.trim();
                if (trimmedValue === "") {
                  e.target.value = "";
                } else {
                  clearErrors(SFSC_IDs.first_name);
                }
              }}
            />
            {errors[SFSC_IDs.first_name] && (
              <p className="text-[--brandError] text-sm mt-1">
                {(errors[SFSC_IDs.first_name] as any)?.message}
              </p>
            )}
          </Columns>
          <Columns className="col-6 md:w-1/2 w-full md:!pl-2">
            <label
              htmlFor={`${SFSC_IDs.last_name}`}
              className="block text-body text-brandBlack mb-2"
            >
              {contactformData?.labelLastname}
            </label>
            <input
              id={`${SFSC_IDs.last_name}`}
              type="text"
              placeholder={contactformData?.lastnameplaceholder}
              maxLength={30}
              className={`focus:outline-none font-light w-full px-4 border-[1px] border-solid stext-base placeholder-brandBlack text-brandBlack rounded h-14 ${
                errors[SFSC_IDs.last_name]
                  ? "border-[--brandError]"
                  : "border-grey350"
              }`}
              {...register(`${SFSC_IDs.last_name}`, {
                required: "Last Name is required.",
              })}
              onChange={(e) => {
                const trimmedValue = e.target.value.trim();
                if (trimmedValue === "") {
                  e.target.value = "";
                } else {
                  clearErrors(SFSC_IDs.last_name);
                }
              }}
            />
            {errors[SFSC_IDs.last_name] && (
              <p className="text-[--brandError] text-sm mt-1">
                {(errors[SFSC_IDs.last_name] as any)?.message}
              </p>
            )}
          </Columns>
        </Row>
        <Row className="mb-4">
          <Columns className="col-6 md:w-1/2 w-full md:mb-0 mb-4 md:!pr-2">
            <label
              htmlFor={`${SFSC_IDs.email}`}
              className="block text-body text-brandBlack mb-2"
            >
              {contactformData?.labelEmail}
            </label>
            <input
              id={`${SFSC_IDs.email}`}
              type="email"
              placeholder={contactformData?.emailplaceholder}
              className={`focus:outline-none font-light w-full px-4 border-[1px] border-solid text-base placeholder-brandBlack text-brandBlack rounded h-14 ${
                errors[SFSC_IDs.email]
                  ? "border-[--brandError]"
                  : "border-grey350"
              }`}
              {...register(`${SFSC_IDs.email}`, {
                required: "Email is required.",
                pattern: {
                  value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                  message: "Invalid email address",
                },
              })}
            />
            {errors[SFSC_IDs.email] && (
              <p className="text-[--brandError] text-sm mt-1">
                {(errors[SFSC_IDs.email] as any)?.message}
              </p>
            )}
          </Columns>
          <Columns className="col-6 md:w-1/2 w-full md:!pl-2">
            <label
              htmlFor={`${SFSC_IDs.phone}`}
              className="block text-body text-brandBlack mb-2"
            >
              {contactformData?.labelPhone}
            </label>
            <input
              id={`${SFSC_IDs.phone}`}
              type="text"
              placeholder={contactformData?.phoneplaceholder}
              className={`focus:outline-none font-light w-full px-4 border-[1px] border-solid text-base placeholder-brandBlack text-brandBlack rounded h-14 ${
                errors[SFSC_IDs.phone]
                  ? "border-[--brandError]"
                  : "border-grey350 "
              }`}
              {...register(`${SFSC_IDs.phone}`, {
                required: "Phone is required.",
                pattern: {
                  value: /^[0-9+\-()\s]{7,15}$/,
                  message: "Invalid phone number",
                },
              })}
              onChange={(e) => {
                const trimmedValue = e.target.value.trim();
                if (trimmedValue === "") {
                  e.target.value = "";
                } else {
                  clearErrors(SFSC_IDs.phone);
                }
              }}
            />
            {errors[SFSC_IDs.phone] && (
              <p className="text-[--brandError] text-sm mt-1">
                {(errors[SFSC_IDs.phone] as any)?.message}
              </p>
            )}
          </Columns>
        </Row>
        <Row className="mb-4">
          <Columns className="col-6 md:w-1/2 w-full md:mb-0 mb-4 md:!pr-2">
            <label
              htmlFor={`${SFSC_IDs.province}`}
              className="block text-body text-brandBlack mb-2"
            >
              {contactformData?.labelProvince}
            </label>
            <Select
              id={`${SFSC_IDs.province}`}
              options={provinceList}
              defaultLabel={contactformData?.provinceplaceholder}
              selectAriaLabel={contactformData?.provinceplaceholder}
              className={` [&_button]:text-base [&_button]:h-14 [&_button]:text-brandBlack [&_button]:pl-4 [&_button]:font-light  [&_button]:border-[1px] [&_button]:border-solid [&_ul>li]:h-14 [&_ul]:max-h-[340px] [&_ul]:overflow-scroll ${
                errors[SFSC_IDs.province]
                  ? "[&_button]:border-[--brandError]"
                  : "[&_button]:border-gray-300"
              }`}
              {...register(`${SFSC_IDs.province}`, {
                required: "Province is required.",
              })}
              onChange={(e: any) => {
                provinceHandle(e);
              }}
            />
            {errors[SFSC_IDs.province] && (
              <p className="text-[--brandError] text-sm mt-1">
                {(errors[SFSC_IDs.province] as any)?.message}
              </p>
            )}
          </Columns>
          <Columns className="col-6 md:w-1/2 w-full md:!pl-2 relative">
            <label
              htmlFor={`${SFSC_IDs.prefered_store}`}
              className="block text-body text-brandBlack mb-2"
            >
              {contactformData?.labelStoreName}
            </label>
            <input
              id={`${SFSC_IDs.prefered_store}`}
              type="text"
              value={newSelectedStore?.locationName || ""}
              placeholder={newSelectedStore?.locationName ? "" : "N/A"}
              className={`focus:outline-none font-light w-full px-4 border-[1px] border-solid text-base placeholder-brandBlack text-brandBlack rounded h-14 ${
                errors.first_name ? "border-[--brandError]" : "border-grey350"
              }`}
              {...register(`${SFSC_IDs.prefered_store}`, {})}
              readOnly
            />
            <input
              type="hidden"
              value={newSelectedStore?.storeNumber || ""}
              {...register(SFSC_IDs.storeIdSale)}
            />
            {newSelectedStore && (
              <Text
                as="span"
                className="icon-close absolute top-[45%] cursor-pointer text-sm right-8"
                onClick={clearSelectedStore}
              />
            )}
            <Box as="div" id="storeSelectionDiv" className="[&_p]:text-sm">
              {parse(contactformData?.differentstoremsg || "", {
                replace: (domNode: any) => {
                  if (
                    domNode.name === "a" &&
                    domNode.attribs?.id === "openModal"
                  ) {
                    return (
                      // eslint-disable-next-line jsx-a11y/anchor-is-valid
                      <a
                        href="#"
                        onClick={openDialog}
                        className="text-brandSecondary underline underline-offset-2 hover:no-underline"
                      >
                        Click Here
                      </a>
                    );
                  }

                  if (
                    domNode.name === "p" &&
                    domNode.parent?.attribs?.id === "storeSelectionDiv"
                  ) {
                    return (
                      <p className="text-sm text-grey950 mt-1 pl-4">
                        {domNode.children}
                      </p>
                    );
                  }
                },
              })}
            </Box>
          </Columns>
        </Row>
        <Row className="mb-4">
          <Columns className="col-6 md:w-1/2 w-full md:!pr-2">
            <label
              htmlFor={`${SFSC_IDs.subject}`}
              className="block text-body text-brandBlack mb-2"
            >
              {contactformData?.labelSubject}
            </label>
            <input
              id={`${SFSC_IDs.subject}`}
              type="text"
              placeholder={contactformData?.subjectplaceholder}
              maxLength={120}
              className={`focus:outline-none font-light w-full px-4 border-[1px] border-solid text-base placeholder-brandBlack text-brandBlack rounded h-14 ${
                errors[SFSC_IDs.subject]
                  ? "border-[--brandError]"
                  : "border-grey350"
              }`}
              {...register(`${SFSC_IDs.subject}`, {
                required: "Subject is required.",
              })}
              onChange={(e) => {
                const trimmedValue = e.target.value.trim();
                if (trimmedValue === "") {
                  e.target.value = "";
                } else {
                  clearErrors(SFSC_IDs.subject);
                }
              }}
            />
            {errors[SFSC_IDs.subject] && (
              <p className="text-[--brandError] text-sm mt-1">
                {(errors[SFSC_IDs.subject] as any)?.message}
              </p>
            )}
          </Columns>
        </Row>
        <Row className="mb-4">
          <Columns className="col-12">
            <label
              htmlFor={`${SFSC_IDs.description}`}
              className="block text-body text-brandBlack mb-2"
            >
              {contactformData?.labelMessage}
            </label>
            <textarea
              id={`${SFSC_IDs.description}`}
              placeholder={contactformData?.messageplaceholder}
              className={`focus:outline-none font-light w-full p-3 border-[1px] border-solid text-base placeholder-brandBlack text-brandBlack rounded h-[151px] ${
                errors[SFSC_IDs.description]
                  ? "border-[--brandError]"
                  : "border-grey350"
              }`}
              {...register(`${SFSC_IDs.description}`, {
                required: "Description is required.",
              })}
              onChange={(e) => {
                const trimmedValue = e.target.value.trim();
                if (trimmedValue === "") {
                  e.target.value = "";
                } else {
                  clearErrors(SFSC_IDs.description);
                }
              }}
            />
            {errors[SFSC_IDs.description] && (
              <p className="text-[--brandError] text-sm mt-0">
                {(errors[SFSC_IDs.description] as any)?.message}
              </p>
            )}
          </Columns>
        </Row>
        {/* reCAPTCHA Section */}
        <Row className="mb-4">
          <Columns className="col-12">
            <ReCAPTCHA
              sitekey={process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY as string}
              onChange={handleRecaptchaChange}
            />
            {recaptchaError && (
              <p className="text-[--brandError] text-sm mt-2">
                {recaptchaError}
              </p>
            )}
          </Columns>
        </Row>
        <Button
          type="submit"
          className="!text-body font-normal px-6 min-h-10 text-brandWhite"
          aria-label={contactformData?.send}
        >
          {contactformData?.send}
        </Button>
      </form>
      <StoreSelectionListingModal
        isPopupOpen={isPopupOpen}
        defaultStoreSelectHandle={defaultStoreSelectHandle}
        handleClearSelectedLocation={handleClearSelectedLocation}
        handleSelectStore={handleSelectStore}
        handleInputChange={handleInputChange}
        handleBlur={handleBlur}
        handleSearchStores={handleSearchStores}
        listStore={listStore}
        isLoading={isLoading}
        searchValue={searchValue}
        closeDialog={closeDialog}
        selectedStore={selectedStore}
        isStoreSelectPopup={isStoreSelectPopup}
        setIsStoreSelectPopup={setIsStoreSelectPopup}
        newSelectedStore={newSelectedStore as IListStores}
      />
    </>
  );
}
