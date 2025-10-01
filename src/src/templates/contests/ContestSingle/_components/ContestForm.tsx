import { SiteContainer } from "@/components/Container";

const ContestForm = ({ props }: any) => {
  return (
    <>
      {props?.buttonLink?.url && (
        <SiteContainer className="max-w-[1286px] mx-auto">
          <iframe
            height={"840px"}
            width={"100%"}
            src={props?.buttonLink?.url || "#"}
            title={`${props?.text || ""}`}
          ></iframe>
        </SiteContainer>
      )}
    </>
  );
};

export default ContestForm;
