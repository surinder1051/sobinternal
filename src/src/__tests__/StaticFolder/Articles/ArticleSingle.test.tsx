// src/__tests__/StaticFolder/ArticleSingle.test.tsx
import "@/utils/tests/mockSetup";
import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import ArticleSingle from "../../../templates/articles/ArticleSingle/_component/ArticleSingle";
import {
  emailShareHandler,
  facebookShareHanlder,
  pinterestShareHandler,
  xShareHandler,
} from "../../../templates/articles/_components/ShareFeature";

// Mocks
jest.mock("@/components/ImageWrapper", () => ({
  __esModule: true,
  default: ({ alt }: any) => <img alt={alt} data-testid="image-wrapper" />,
}));

jest.mock("postcss/lib/container", () => ({
  SiteContainer: ({ children }: any) => (
    <div data-testid="site-container">{children}</div>
  ),
}));

jest.mock("@/helpers/gpt", () => ({
  __esModule: true,
  default: ({ id }: any) => <div data-testid="ad-slot">{id}</div>,
}));

jest.mock("../../../templates/articles/_components/ShareFeature", () => ({
  emailShareHandler: jest.fn(),
  facebookShareHanlder: jest.fn(),
  pinterestShareHandler: jest.fn(),
  xShareHandler: jest.fn(),
}));

jest.mock("../../../templates/articles/CommonFunctions", () => ({
  AddFULLAEMURL: (html: string) => html,
}));

jest.mock("@/utils/adsTempConstant", () => ({
  adsScript: {
    "": {
      leaderboardBottom: {
        id: "mock-ad-id",
      },
    },
  },
}));

jest.mock(
  "@/templates/articles/ArticleSingle/_component/RelatedArticles",
  () => ({
    __esModule: true,
    default: ({ data }: any) => (
      <div data-testid="related-articles">
        {data.map((item: any, idx: number) => (
          <div key={idx}>{item.title}</div>
        ))}
      </div>
    ),
  })
);

jest.mock("next/navigation", () => ({
  usePathname: () => "/mock-path",
}));

jest.mock("@/utils/hooks/useInteractionEventAnalytics", () => ({
  __esModule: true,
  default: () => jest.fn(),
}));

jest.mock("../../../templates/articles/_components/ShareFeature", () => ({
  emailShareHandler: jest.fn(),
  facebookShareHanlder: jest.fn(),
  pinterestShareHandler: jest.fn(),
  xShareHandler: jest.fn(),
}));

jest.mock("next/navigation", () => ({
  usePathname: () => "/mock-path",
}));

jest.mock("@/utils/hooks/reactUseCustomHooks", () => ({
  ...jest.requireActual("@/utils/hooks/reactUseCustomHooks"),
  useAppSelector: jest.fn(() => ""),
  useState: jest.fn((val) => [val, jest.fn()]),
}));

jest.mock("@/templates/articles/ArticleSingle/_component/ArticleSingle", () => {
  const actual = jest.requireActual("@/templates/articles/ArticleSingle/_component/ArticleSingle");
  return {
    ...actual,
    __esModule: true,
    default: (props: any) => actual.default({ ...props, socialLinks: [] }), // override
  };
});


// Test helpers
const renderWithRedux = (ui: React.ReactNode) => {
  const store = configureStore({
    reducer: {
      adsSclice: (state = { page: "" }) => state, // simplified mock reducer
    },
  });

  return render(<Provider store={store}>{ui}</Provider>);
};

// Props
const baseProps = {
  id: "article-id-123",
  bannertitle: "Test Banner Title",
  bannerimgHeight: 300,
  bannersrc: "banner.jpg",
  bannerimgalt: "Banner Image",
  bannerimgWidth: 1920,
  postedDate: "July 9, 2024",
  author: "John Doe",
  buttonText: "Discover More",
  video: "",
  thumbnail: "",
  buttonLink: "/inspiration",
  layout: "layout-1",
  relatedArticleText: "Related Articles",
  showRelatedArticles: true,
  relatedArticleslist: [{ title: "Related 1" }, { title: "Related 2" }],
  data: {
    heading: "Article Heading",
    description: "<p>This is a description.</p>",
    articleInitialText: "<p>Intro paragraph.</p>",
    bottomDescription: "<p>Bottom section here.</p>",
    articleInitialImage: "/article-image.jpg",
  },
  products : {}
};

// Tests
describe("ArticleSingle", () => {
  it("renders all major article sections", () => {
    renderWithRedux(
      <ArticleSingle {...baseProps}>Child content here</ArticleSingle>
    );

    expect(screen.getByAltText("Banner Image")).toBeInTheDocument();
    expect(screen.getByText("Test Banner Title")).toBeInTheDocument();
    expect(screen.getByText("Article Heading")).toBeInTheDocument();
    expect(screen.getByText("Bottom section here.")).toBeInTheDocument();
    expect(screen.getByText("Child content here")).toBeInTheDocument();
    expect(screen.getByTestId("related-articles")).toBeInTheDocument();
    expect(screen.getByText("Related 1")).toBeInTheDocument();
    expect(screen.getByText("Related 2")).toBeInTheDocument();
  });
  

  it("renders social share buttons", () => {
    renderWithRedux(<ArticleSingle {...baseProps} />);
    expect(screen.getByLabelText("icon-facebook")).toBeInTheDocument();
    expect(screen.getByLabelText("icon-pinterest")).toBeInTheDocument();
    expect(screen.getByLabelText("icon-twitter")).toBeInTheDocument();
    expect(screen.getByLabelText("icon-share")).toBeInTheDocument();
  });

  it("renders AdSlot when showRelatedArticles is false", () => {
    const modified = { ...baseProps, showRelatedArticles: false };
    renderWithRedux(<ArticleSingle {...modified} />);
    expect(screen.getAllByTestId("ad-slot").length).toBeGreaterThan(0);
  });

  it("does not render video play button when video is empty", () => {
    renderWithRedux(<ArticleSingle {...baseProps} />);
    expect(screen.queryByLabelText("demo icon")).not.toBeInTheDocument();
  });

  it("renders AdSlot inside related articles section when showRelatedArticles is true", () => {
    renderWithRedux(<ArticleSingle {...baseProps} />);
    // There should still be an ad-slot rendered inside related section
    expect(screen.getAllByTestId("ad-slot").length).toBeGreaterThan(0);
  });

  it("renders video thumbnail and play button when video is provided", () => {
    const propsWithVideo = {
      ...baseProps,
      video: "https://youtube.com/embed/demo",
      thumbnail: "thumbnail.jpg",
    };
    renderWithRedux(<ArticleSingle {...propsWithVideo} />);
    expect(screen.getByAltText("Banner Image")).toBeInTheDocument(); // ✅ fix here
    expect(screen.getByLabelText("demo icon")).toBeInTheDocument();
  });

  it("triggers social share handlers on button click", () => {
    renderWithRedux(<ArticleSingle {...baseProps} />);
    
    fireEvent.click(screen.getByLabelText("icon-facebook"));
    fireEvent.click(screen.getByLabelText("icon-pinterest"));
    fireEvent.click(screen.getByLabelText("icon-twitter"));
    fireEvent.click(screen.getByLabelText("icon-share"));
  
    expect(facebookShareHanlder).toHaveBeenCalled();
    expect(pinterestShareHandler).toHaveBeenCalled();
    expect(xShareHandler).toHaveBeenCalled();
    expect(emailShareHandler).toHaveBeenCalled();
  });
  
  it("renders banner image when video is empty", () => {
    const propsWithoutVideo = {
      ...baseProps,
      video: "",
      thumbnail: "",
    };
  
    renderWithRedux(<ArticleSingle {...propsWithoutVideo} />);
    expect(screen.getByAltText("Banner Image")).toBeInTheDocument(); // alt from bannersrc
  });

  it("does not render title banner if bannertitle is not provided", () => {
    const props = {
      ...baseProps,
      bannertitle: undefined,
    };
  
    renderWithRedux(<ArticleSingle {...props} />);
    expect(screen.queryByRole("heading", { level: 1 })).not.toBeInTheDocument();
  });
  

  it("renders only heading if description and text are absent", () => {
    const props = {
      ...baseProps,
      data: { heading: "Only Heading" },
    };
    renderWithRedux(<ArticleSingle {...props} />);
    expect(screen.getByText("Only Heading")).toBeInTheDocument();
  });
  
  it("renders only description if heading and text are absent", () => {
    const props = {
      ...baseProps,
      data: { description: "<p>Only description</p>" },
    };
    renderWithRedux(<ArticleSingle {...props} />);
    expect(screen.getByText("Only description")).toBeInTheDocument();
  });
  
  it("renders only articleInitialText if heading and description are absent", () => {
    const props = {
      ...baseProps,
      data: { articleInitialText: "<p>Only articleInitialText</p>" },
    };
    renderWithRedux(<ArticleSingle {...props} />);
    expect(screen.getByText("Only articleInitialText")).toBeInTheDocument();
  });

  it("does not render related article heading if text is not provided", () => {
    const props = {
      ...baseProps,
      relatedArticleText: "",
    };
    renderWithRedux(<ArticleSingle {...props} />);
    expect(screen.queryByText("Related Articles")).not.toBeInTheDocument();
  });
  
  
  
  
});
