"use client";
import { stripHtmlTags } from "@/helpers/useCommonFunctions";
import { useEffect } from "@/utils/hooks/reactUseCustomHooks";

const SeoSchema = ({ data }: { data: Record<string, any> }) => {

  const mergedFaqlist = Object.entries(data)
    .filter(([key]) => key.startsWith("accordion"))
    .flatMap(([, value]: any) => value?.faqlist ?? []);

  const FaqList = mergedFaqlist.map((item: any) => ({
    "@type": "Question",
    name: item.label,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.description,
    },
  }));

  const schemaData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FaqList,
  };

  const cleanSchemaData = {
    ...schemaData,
    mainEntity: schemaData.mainEntity.map((item) => ({
      ...item,
      acceptedAnswer: {
        ...item.acceptedAnswer,
        text: stripHtmlTags(item.acceptedAnswer.text),
      },
    })),
  };
  useEffect(() => {
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.text = JSON.stringify(cleanSchemaData);
    document.head.appendChild(script);

    return () => {
      document.head.removeChild(script);
    };
  }, [data]);

  return null;
};

export default SeoSchema;
