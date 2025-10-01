import { usePathname } from "next/navigation";
import { MockMealPlanCategories } from "./ConstantRecipe";
// jest.setup.js
import { TextEncoder, TextDecoder } from "util";
global.TextEncoder = TextEncoder as typeof global.TextEncoder;
global.TextDecoder = TextDecoder as typeof global.TextDecoder;
jest.mock("@azure/identity", () => ({
  ClientSecretCredential: jest.fn(),
}));

jest.mock("@dxp-feed/algolia", () => ({
  usePagination: jest.fn(),
  useFilter: jest.fn(),
  useClearFilters: jest.fn().mockReturnValue(jest.fn()),
  algoliaClient: jest.fn(),
  useAlgoliaSearch: jest.fn(),
  useSortBy: jest.fn(() => ({ options: [], currentRefinement: "" })),
  useHits: jest.fn(),
}));

jest.mock("@dxp-feed/gigya", () => ({
  useGigya: jest.fn(),
  useGigyaAccount: jest.fn(),
  useGigyaLogout: jest.fn(),
}));

// Mock react-redux
jest.mock("react-redux", () => ({
  ...jest.requireActual("react-redux"),
  useSelector: jest.fn(),
  useDispatch: jest.fn(() => jest.fn()),
}));

jest.mock("next/navigation", () => {
  return {
    useRouter: jest.fn(() => ({
      push: jest.fn(),
      replace: jest.fn(),
      refresh: jest.fn(),
      back: jest.fn(),
      forward: jest.fn(),
      prefetch: jest.fn(),
    })),
    usePathname: jest.fn(() => "/mock-path"),
    useSearchParams: jest.fn(() => new URLSearchParams()),
    useParams: jest.fn(() => ({})), // Optional
  };
});

jest.mock("next/router", () => ({
  useRouter: jest.fn(() => ({
    route: "/",
    pathname: "/",
    query: {},
    asPath: "/",
    push: jest.fn(),
    replace: jest.fn(),
    reload: jest.fn(),
    back: jest.fn(),
    prefetch: jest.fn().mockResolvedValue(undefined),
    beforePopState: jest.fn(),
    events: {
      on: jest.fn(),
      off: jest.fn(),
      emit: jest.fn(),
    },
    isFallback: false,
  })),
}));

jest.mock("@/utils/hooks/reactUseCustomHooks", () => {
  const actual = jest.requireActual("@/utils/hooks/reactUseCustomHooks");

  return {
    __esModule: true,
    ...actual,
    useAppSelector: jest.fn(),
    useAppDispatch: jest.fn(() => jest.fn()),
    //useNetwork: jest.fn(() => true),
  };
});
jest.mock(
  "@/templates/recipes/common/commonRecipeFunctions/useNetwork",
  () => ({
    __esModule: true,
    default: jest.fn(), // mock default export
  })
);
const mockGetAccountInfo = jest.fn().mockResolvedValue({
  idToken: "stub-id-token",
  uid: "stub-uid",
});
const mockResetLoginParams = jest.fn();

jest.mock(
  "@/templates/recipes/common/commonRecipeFunctions/getGigyaToken",
  () => ({
    __esModule: true,
    useGigyaToken: jest.fn(() => ({
      idToken: "stub-id-token",
      getAccountInfo: mockGetAccountInfo,
      resetLoginParams: mockResetLoginParams,
    })),
  })
);

jest.mock("@/templates/mealPlan/commonFunctions/mealPlanUtils", () => ({
  fetchMealPlanDataFun: jest.fn(),
  groupMealsByDateAndType: jest.fn(),
  mapToMealCategories: jest.fn(() => MockMealPlanCategories),
  getMealCategoryName: jest.fn(),
  fetchDataFromAlgolia: jest.fn(),
  fetchAndUpdateMealData: jest.fn(),
  setAllMealPlanDataFunc: jest.fn(),
}));

jest.mock("@/utils/hooks/reactUseCustomHooks");

jest.mock("@/services/recipes", () => ({
  getRecipeList: jest.fn(),
  deleteRecipe: jest.fn(),
  getRecipePersonalNote: jest.fn(),
}));

jest.mock("@/utils/apiResponse", () => ({
  fetchSafeJson: jest.fn(),
}));

const mockGigyaToken = jest.fn().mockResolvedValue({
  idToken: "mock-token",
});
jest.mock("@/helpers/gigyaCentralSsoHook", () => ({
  useGigyaAccountInfo: jest.fn(() => mockGigyaToken),
}));

jest.mock("@redis/client", () => ({
  createClient: () => ({
    connect: jest.fn(),
    disconnect: jest.fn(),
    on: jest.fn(),
    get: jest.fn(),
    set: jest.fn(),
  }),
}));
