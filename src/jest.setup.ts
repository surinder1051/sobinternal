import "@testing-library/jest-dom"; // Extends jest with custom matchers for DOM nodes
import { loadEnvConfig } from "@next/env";
// Load environment variables from `.env` files
const projectDir = process.cwd();
loadEnvConfig(projectDir);
// Mocking Next.js router
jest.mock("next/router", () => ({
  useRouter: jest.fn(() => ({
    route: "/",
    pathname: "/",
    query: {},
    asPath: "/",
    push: jest.fn(),
    replace: jest.fn(),
    back: jest.fn(),
    prefetch: jest.fn(() => Promise.resolve(true)),
    beforePopState: jest.fn(),
    events: {
      on: jest.fn(),
      off: jest.fn(),
      emit: jest.fn(),
    },
  })),
}));

// __mocks__/globalMocks.js

jest.mock(
  'instantsearch.js/es/connectors/relevant-sort/connectRelevantSort.js',
  () => ({
    __esModule: true,
    default: () => () => ({
      init: () => {},
      render: () => {},
      dispose: () => {},
    }),
  })
);

jest.mock(
  'instantsearch.js/es/connectors/voice-search/connectVoiceSearch.js',
  () => ({
    __esModule: true,
    default: () => () => ({
      init: () => {},
      render: () => {},
      dispose: () => {},
    }),
  })
);

jest.mock('instantsearch.js/es/middlewares/index.js', () => ({
  __esModule: true,
  createInsightsMiddleware: jest.fn(() => ({
    subscribe: () => {},
    unsubscribe: () => {},
  })),
}));

