import BreadcrumbWrapper from "../Breadcrumb";

const AEMBreadcrumb: any = ({ data = {}, breadcrumb = [] }: any) => {
  const BreadCrumArray =
    data?.[":items"]?.["root"]?.[":items"]?.["experiencefragment-header"]?.[
      ":items"
    ]?.["root"]?.[":items"]?.["breadcrumb"]?.["items"];
  return (
    <BreadcrumbWrapper
      breadcrumbList={
        Array.isArray(BreadCrumArray)
          ? BreadCrumArray.map((ele: any, i: number) => ({
              text: breadcrumb[i]?.required
                ? breadcrumb[i]?.text
                : BreadCrumArray[i]?.title,
              href: breadcrumb[i]?.href,
            }))
          : []
      }
    />
  );
};

export default AEMBreadcrumb;
