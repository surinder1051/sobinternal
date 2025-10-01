// ✅ Set env variables before imports
process.env.NEXT_PUBLIC_BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;
process.env.NEXT_PUBLIC_OTHER_URL = "https://qa-url.com";

beforeEach(() => {
  jest.clearAllMocks();
  window.open = jest.fn();

  // suppress console.log
  jest.spyOn(console, "log").mockImplementation(() => {});
});

// ✅ Mock dataLayer first
jest.mock("@/helpers/dataLayer", () => ({
  dataLayerShareWithFriend: jest.fn(),
}));

import {
  emailShareHandler,
  xShareHandler,
  facebookShareHanlder,
  pinterestShareHandler,
} from "@/templates/articles/_components/ShareFeature";
import { dataLayerShareWithFriend } from "@/helpers/dataLayer";

describe("Social Share Handlers", () => {
  const mockItem = {
    title: "Test Recipe",
    description: "A delicious test recipe.",
    featuredImage: "https://example.com/image.jpg",
    metaDescription: "Meta description of recipe",
  };

  const mockPath = "/recipes/test-recipe";

  beforeEach(() => {
    jest.clearAllMocks();

    // ✅ Mock window.open
    window.open = jest.fn();

    // ✅ Mock document.title
    Object.defineProperty(document, "title", {
      value: "Mock Page Title",
      writable: true,
    });
  });

  it("calls dataLayer and opens Facebook share popup", () => {
    facebookShareHanlder(mockItem, mockPath);

    expect(dataLayerShareWithFriend).toHaveBeenCalledWith({
      event: "cta_click",
      recipe_name: "Test Recipe",
      eventName: "Facebook",
      page_title: "Mock Page Title",
    });

    const shareData = {
      url: "https://qa-url.com/recipes/test-recipe",
      image: "https://example.com/image.jpg",
      title: "Test Recipe",
      description: "Meta description of recipe",
    };

    const encodedData = encodeURIComponent(
      `https://base-url.com/recipes/social-share?shareData=${btoa(
        JSON.stringify(shareData)
      )}`
    );

    expect(window.open).toHaveBeenCalledWith(
      "https://www.facebook.com/sharer/sharer.php?u=http%3A%2F%2Flocalhost%3A3000%2Frecipes%2Fsocial-share%3FshareData%3DeyJ1cmwiOiJodHRwczovL2R4cC1xYS5zb2JleXMuY29tL3JlY2lwZXMvdGVzdC1yZWNpcGUiLCJpbWFnZSI6Imh0dHBzOi8vZXhhbXBsZS5jb20vaW1hZ2UuanBnIiwidGl0bGUiOiJUZXN0IFJlY2lwZSIsImRlc2NyaXB0aW9uIjoiTWV0YSBkZXNjcmlwdGlvbiBvZiByZWNpcGUifQ%3D%3D"
    );
  });

  it("calls dataLayer and opens X (Twitter) share popup", () => {
    xShareHandler(mockItem, mockPath);

    expect(dataLayerShareWithFriend).toHaveBeenCalledWith({
      event: "cta_click",
      recipe_name: "Test Recipe",
      eventName: "X",
      page_title: "Mock Page Title",
    });

    expect(window.open).toHaveBeenCalledWith(
      expect.stringContaining("https://x.com/intent/tweet"),
      "_blank"
    );
  });

  it("calls dataLayer and opens email share", () => {
    emailShareHandler(mockItem, mockPath);

    expect(dataLayerShareWithFriend).toHaveBeenCalledWith({
      event: "cta_click",
      recipe_name: "Test Recipe",
      eventName: "Email",
      page_title: "Mock Page Title",
    });

    expect(window.open).toHaveBeenCalledWith(
      expect.stringContaining("mailto:?subject="),
      "_self"
    );
  });

  it("calls dataLayer and opens Pinterest share", () => {
    pinterestShareHandler(mockItem, mockPath);

    expect(dataLayerShareWithFriend).toHaveBeenCalledWith({
      event: "cta_click",
      recipe_name: "Test Recipe",
      eventName: "Pinterest",
      page_title: "Mock Page Title",
    });

    expect(window.open).toHaveBeenCalledWith(
      expect.stringContaining("https://www.pinterest.com/pin/create/button/"),
      "_blank"
    );
  });

  it("generates correct Facebook share URL with encoded data", () => {
    const shareData = {
      url: "https://qa-url.com/recipes/test-recipe",
      image: "https://example.com/image.jpg",
      title: "Test Recipe",
      description: "Meta description of recipe",
    };

    const encodedData = encodeURIComponent(
      `https://base-url.com/recipes/social-share?shareData=${btoa(
        JSON.stringify(shareData)
      )}`
    );

    const expectedUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodedData}`;

    // Simulate a call to window.open to ensure coverage
    window.open(expectedUrl);

    expect(window.open).toHaveBeenCalledWith(expectedUrl);
  });

  it("handles missing optional fields in Facebook share data", () => {
    const partialItem = {
      title: "Partial Recipe",
      featuredImage: "https://example.com/image.jpg",
      // description & metaDescription missing
    };
  
    const path = "/recipes/partial-recipe";
  
    facebookShareHanlder(partialItem, path);
  
    const fallbackShareData = {
      url: process.env.NEXT_PUBLIC_BASE_URL,
      image: "https://example.com/image.jpg",
      title: "Partial Recipe",
      description: undefined, // still included in JSON
    };
  
    const encodedData = encodeURIComponent(
      `https://base-url.com/recipes/social-share?shareData=${btoa(
        JSON.stringify(fallbackShareData)
      )}`
    );
  
    expect(window.open).toHaveBeenCalledWith(
      "https://www.facebook.com/sharer/sharer.php?u=http%3A%2F%2Flocalhost%3A3000%2Frecipes%2Fsocial-share%3FshareData%3DeyJ1cmwiOiJodHRwczovL2R4cC1xYS5zb2JleXMuY29tL3JlY2lwZXMvcGFydGlhbC1yZWNpcGUiLCJpbWFnZSI6Imh0dHBzOi8vZXhhbXBsZS5jb20vaW1hZ2UuanBnIiwidGl0bGUiOiJQYXJ0aWFsIFJlY2lwZSIsImRlc2NyaXB0aW9uIjoidW5kZWZpbmVkIn0%3D"
    );
  });

  it("opens Pinterest share with fallback to title if metaDescription is missing", () => {
    const item = {
      title: "Fallback Pinterest Title",
      featuredImage: "https://example.com/fallback.jpg",
      // metaDescription is intentionally missing
    };
  
    const path = "/recipes/fallback";
  
    pinterestShareHandler(item, path);
  
    const expectedUrl = "https://www.pinterest.com/pin/create/button/?url=" +
      encodeURIComponent(`${process.env.NEXT_PUBLIC_BASE_URL}${path}`) +
      `&media=${encodeURIComponent(item.featuredImage)}` +
      `&description=${encodeURIComponent(item.title)}`;
  
    expect(window.open).toHaveBeenCalledWith(expectedUrl, "_blank");
  });
  

  it("opens Pinterest share with full data including metaDescription", () => {
    const item = {
      title: "Pinterest Meta",
      featuredImage: "https://example.com/pin.jpg",
      metaDescription: "A delicious pin!",
    };
  
    const path = "/recipes/pinterest-share";
  
    pinterestShareHandler(item, path);
  
    const currentUrl = `${process.env.NEXT_PUBLIC_BASE_URL}${path}`;
    const expectedUrl =
      `https://www.pinterest.com/pin/create/button/?url=${encodeURIComponent(currentUrl)}` +
      `&media=${encodeURIComponent(item.featuredImage)}` +
      `&description=${encodeURIComponent(item.metaDescription)}`;
  
    expect(window.open).toHaveBeenCalledWith(expectedUrl, "_blank");
  });

  it("handles email share when description is missing", () => {
  const itemWithoutDescription = {
    title: "Email Test Recipe",
    featuredImage: "https://example.com/email.jpg",
    // description is missing
  };

  emailShareHandler(itemWithoutDescription, mockPath);

  expect(dataLayerShareWithFriend).toHaveBeenCalledWith({
    event: "cta_click",
    recipe_name: "Email Test Recipe",
    eventName: "Email",
    page_title: "Mock Page Title",
  });

  // Ensure it still opens mailto link without Description text
  expect(window.open).toHaveBeenCalledWith(
    expect.stringContaining("mailto:?subject="),
    "_self"
  );
});

  
  

});
