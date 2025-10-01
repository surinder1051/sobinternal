import Link from "@/components/Link";
import { toSlug } from "../../common/commonRecipeFunctions";

const RecipeTag = ({
  recipeTags,
  className,
}: {
  recipeTags: Array<string>;
  className: string;
}) => {
  return (
    <>
      {recipeTags?.map((tag: string, index: any) => (
        <Link href={`/recipe-tag/${toSlug(tag)}`} key={`${tag}-${index}`}>
          <span className={className}>{tag}</span>
        </Link>
      ))}
    </>
  );
};
export default RecipeTag;
