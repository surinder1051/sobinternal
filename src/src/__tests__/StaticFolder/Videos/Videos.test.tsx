/**
 * @jest-environment jsdom
 */

import React from "react";
import { render, screen } from "@testing-library/react";
import VideosPage, {
  generateMetadata,
} from "@/app/[locale]/(root)/videos/page";

jest.mock("@/utils/constant", () => ({
  ...jest.requireActual("@/utils/constant"),
  webBaseUrl: "https://www.maxfashion.in",
}));


jest.mock("@/services/aem", () => ({
  fetchAemContent: jest.fn((path: string) => {
    if (path.includes("layout")) {
      return Promise.resolve({
        brandSlug: "Brand Video",
        description: "Layout Description",
        text: "Some Text",
      });
    }
    return Promise.resolve({
      data: {
        videoModelList: {
          items: [
            {
              title: "Sample Video",
              url: "https://sample.com/video.mp4",
            },
          ],
        },
      },
    });
  }),
}));

jest.mock("@/helpers/ServerFuncytions", () => ({
  DestructureAEMLayout: jest.fn((data: any) => {
    return {
      Items: {
        heading: "Section Heading",
      },
    };
  }),
}));

jest.mock("@/components/AEMBreadcrumb", () => (props: any) => (
  <div data-testid="breadcrumb">Breadcrumb: {JSON.stringify(props.breadcrumb)}</div>
));

jest.mock("@/templates/videos/_components/videosClient", () => (props: any) => (
  <div data-testid="videos-client">VideosClient: {JSON.stringify(props.videoData)}</div>
));

jest.mock("@/components/Container", () => ({
  SiteContainer: (props: any) => <div data-testid="site-container">{props.children}</div>,
}));

describe("VideosPage", () => {
  it("renders breadcrumb and videosClient with data", async () => {
    render(await VideosPage());

    expect(screen.getByTestId("breadcrumb")).toHaveTextContent("Home");
    expect(screen.getByTestId("breadcrumb")).toHaveTextContent("Videos");

    expect(screen.getByTestId("videos-client")).toHaveTextContent("Sample Video");
  });

  it("generateMetadata returns correct metadata", async () => {
    const metadata = await generateMetadata();
    expect(metadata.title).toBe("Videos");
    expect(metadata.description).toBe("descriptoin");
    expect(metadata.alternates?.canonical).toBe("https://www.maxfashion.in/videos");
  });
});
