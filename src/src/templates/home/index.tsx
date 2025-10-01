import Loader from "@/components/Loader";
import HomeContent from "@/templates/home/HomeContent";
import SearchResults from "@/templates/home/SearchResults";
import { GLOBAL_SEARCH_QUERY_PARAM_KEY } from "@/utils/constant";
import { Suspense } from "react";
import HomeDispatch from "./HomeDispatch";

export default function Home({
  aemData,
  searchParams
}: Readonly<{
  aemData: any;
  searchParams: any;
  }>) {
  const isSearchQuery = Object.keys(searchParams).includes(
    GLOBAL_SEARCH_QUERY_PARAM_KEY
  );
  return (
    <Suspense
      fallback={
        <Loader className="flex fixed z-[1020] top-0 w-full h-full overflow-hidden items-center bg-[#4C4C4C80]/[.5]" />
      }
    >
      <HomeDispatch aemData={aemData} />
      {isSearchQuery ? <SearchResults /> : <HomeContent aemData={aemData} />}
    </Suspense>
  );
}
