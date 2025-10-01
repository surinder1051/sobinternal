"use client";
import { verifyRecaptcha } from "@/services/recaptcha";
import {
  useAppSelector,
  useRef,
  useState,
} from "@/utils/hooks/reactUseCustomHooks";
import { Question } from "@/utils/types/aem";
import { Columns } from "@dxp-feed/ui";
import { Box } from "@dxp-feed/ui/Box";
import { Button } from "@dxp-feed/ui/Button";
import { Input } from "@dxp-feed/ui/Input";
import { Select, SelectProps } from "@dxp-feed/ui/Select";
import ReCAPTCHA from "react-google-recaptcha";
import { useForm } from "react-hook-form";

const ContactForm = () => {
  const recaptchaRef = useRef<ReCAPTCHA>(null);
  const [isVerified, setIsVerified] = useState(false);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    province: "",
    storeName: "",
    category: "",
    subject: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setValue(e.target.name, e.target.value, { shouldValidate: true });
  };

  async function handleCaptchaSubmission(token: string | null) {
    try {
      if (!token) {
        setIsVerified(false);
        return;
      }
      const response = await verifyRecaptcha(token);
      if (response?.success) {
        setIsVerified(true);
      } else {
        setIsVerified(false);
      }
    } catch (e) {
      console.log("error in captcha:", e);
      setIsVerified(false);
    }
  }

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<any>();
  const onSubmit = (e: React.FormEvent) => {
    console.log("Form submitted:", formData, e);
  };
  const { ContactForm } = useAppSelector((state) => state?.contactFormSlice);

  const handleProvinceChange = (value: string) => {
    handleChange({
      target: { name: "province", value },
    } as React.ChangeEvent<HTMLSelectElement>);
  };
  const handleCategoryChange = (value: string) => {
    handleChange({
      target: { name: "category", value },
    } as React.ChangeEvent<HTMLSelectElement>);
  };

  const transformArray = (
    arr: string[]
  ): { optionname: string; optionval: string }[] => {
    return [
      { optionname: "Province*", optionval: "" },
      ...arr.map((item) => ({ optionname: item, optionval: item })),
    ];
  };

  const transformQuestionArray = (
    arr: Question[]
  ): { optionname: string; optionval: string }[] => {
    return [
      { optionname: "Select Category*", optionval: "" },
      ...arr.map((item) => ({ optionname: item.label, optionval: item.label })),
    ];
  };

  return (
    <Columns className="col-xl-8 col-lg-7 col-12">
      <Box as="div" className="contact-form">
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="text-base text-brandBlack"
        >
          <Box as="div" className="grid grid-cols-1 md:grid-cols-2 gap-x-6">
            <Box as="div" className="mb-6">
              <Input
                type="text"
                id="fullName"
                placeholder={ContactForm?.fullnameplaceholder}
                value={formData.fullName}
                {...register(`fullName`, {
                  required: "Full Name is required",
                })}
                onChange={handleChange}
                className={`min-h-14 border-r-4 w-full border border-grey350 placeholder:text-base placeholder:text-brandBlack rounded-md px-3 py-2 !font-normal  ${errors.fullName ? "border-red200" : "border-grey350"}`}
              />
            </Box>
            <Box as="div" className="mb-6">
              <Input
                type="email"
                id="email"
                placeholder={ContactForm?.emailplaceholder}
                value={formData.email}
                {...register(`email`, {
                  required: "Email is required",
                })}
                onChange={handleChange}
                className={`min-h-14 border-r-4 w-full border border-grey350 placeholder:text-base placeholder:text-brandBlack rounded-md px-3 py-2 !font-normal  ${errors.email ? "border-red200" : "border-grey350"}`}
              />
            </Box>
            <Box as="div" className="mb-6">
              <Input
                type="tel"
                id="phone"
                placeholder={ContactForm?.phoneplaceholder}
                value={formData.phone}
                {...register(`phone`, {
                  required: "Phone Number is required",
                })}
                onChange={handleChange}
                className={`min-h-14 border-r-4 w-full border border-grey350 placeholder:text-base placeholder:text-brandBlack rounded-md px-3 py-2 !font-normal ${errors.phone ? "border-red200" : "border-grey350"}`}
              />
            </Box>

            <Box as="div" className="mb-6">
              <Select
                options={transformArray(ContactForm?.provinceList ?? [])}
                id="province"
                defaultValue={formData.province}
                {...register(`province`, {
                  required: "Province is required",
                })}
                onChange={handleProvinceChange}
                className={`[&>button]:min-h-14 w-full [&>button]:text-base [&>button]:text-brandBlack ![&>button]:font-normal ${errors.province ? "[&>button]:border-red200" : "[&>button]:border-grey350"}`}
              ></Select>
            </Box>
          </Box>
          <Box
            as="div"
            className="grid grid-cols-1 lg:grid-cols-2 gap-x-6 mb-6"
          >
            <Input
              type="text"
              id="storeName"
              value={formData.storeName}
              placeholder={ContactForm?.storeplaceholder}
              {...register(`storeName`, {
                required: "Store Name is required",
              })}
              onChange={handleChange}
              className={`min-h-14 border-r-4 w-full border border-grey350 placeholder:text-base placeholder:text-brandBlack rounded-md px-3 py-2 !font-normal ${errors.storeName ? "border-red200" : "border-grey350"}`}
            />
          </Box>
          <Box as="div" className="grid grid-cols-1 md:grid-cols-2  gap-x-6">
            <Box as="div" className="mb-6">
              <Select
                id="category"
                options={transformQuestionArray(
                  ContactForm?.questionlist ?? []
                )}
                defaultValue={formData.category}
                {...register(`category`, {
                  required: "Category is required",
                })}
                onChange={handleCategoryChange}
                className={`[&>button]:min-h-14 w-full  ![&>button]:font-normal [&>button]:text-base [&>button]:text-brandBlack ${
                  errors.category
                    ? "[&>button]:border-red200"
                    : "[&>button]:border-grey350"
                }`}
              ></Select>
            </Box>
            <Box as="div" className="mb-6">
              <Input
                type="text"
                id="subject"
                placeholder={ContactForm?.subjectplaceholder}
                value={formData.subject}
                {...register(`subject`, {
                  required: "Subject is required",
                })}
                onChange={handleChange}
                className={`min-h-14 border-r-4 w-full border border-grey350 placeholder:text-base placeholder:text-brandBlack rounded-md px-3 py-2 !font-normal ${errors.subject ? "border-red200" : "border-grey350"}`}
              />
            </Box>
          </Box>
          <Box as="div" className="mb-6">
            <textarea
              id="message"
              placeholder={ContactForm?.messageplaceholder}
              value={formData.message}
              {...register(`message`, {
                required: "Message is required",
              })}
              onChange={handleChange}
              rows={3}
              className={`min-h-[187px] resize-none w-full border border-grey350 placeholder:text-base rounded-md px-3 py-2 !font-normal placeholder:text-brandBlack ${errors.message ? "border-red200" : "border-grey350"}`}
            ></textarea>
          </Box>
          <Box as="div">
            <Box
              as="div"
              className="g-recaptcha"
              data-sitekey="your-site-key"
            ></Box>
          </Box>
          {/* <ReCAPTCHA
      sitekey={process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY!}
      ref={recaptchaRef}
      onChange={handleCaptchaSubmission}
    /> */}
          <Button
            disabled={!isVerified}
            type="submit"
            variant="primary"
            aria-label="Send"
            className="bg-brandSecondary text-brandWhite py-2 !font-normal rounded-full"
          >
            Send
          </Button>
        </form>
      </Box>
    </Columns>
  );
};

export default ContactForm;
