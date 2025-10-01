import React from "react";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import { SearchProvider } from "@dxp-feed/algolia";
import { algoliaConfig } from "@/services/algolia/config";
import AlgoliaSearchProvider from "@/templates/algolia/SearchProvider";

// Mock the external dependencies
jest.mock("@dxp-feed/algolia", () => ({
  SearchProvider: jest.fn(({ children }) => (
    <div data-testid="search-provider">{children}</div>
  )),
}));

jest.mock("@/services/algolia/config", () => ({
  algoliaConfig: {
    appId: "test-app-id",
    apiKey: "test-api-key",
  },
}));

const MockedSearchProvider = SearchProvider as jest.MockedFunction<
  typeof SearchProvider
>;

describe("AlgoliaSearchProvider", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  const TestComponent = () => <div data-testid="test-child">Test Child</div>;

  it("renders children correctly", () => {
    render(
      <AlgoliaSearchProvider indexName="test-index">
        <TestComponent />
      </AlgoliaSearchProvider>
    );

    expect(screen.getByTestId("test-child")).toBeInTheDocument();
  });

  it("passes required props to SearchProvider", () => {
    render(
      <AlgoliaSearchProvider indexName="test-index">
        <TestComponent />
      </AlgoliaSearchProvider>
    );

    expect(MockedSearchProvider).toHaveBeenCalledWith(
      expect.objectContaining({
        appId: "test-app-id",
        apiKey: "test-api-key",
        indexName: "test-index",
        routing: false,
      }),
      {}
    );
  });

  it("passes custom routing prop when provided", () => {
    render(
      <AlgoliaSearchProvider indexName="test-index" routing={true}>
        <TestComponent />
      </AlgoliaSearchProvider>
    );

    expect(MockedSearchProvider).toHaveBeenCalledWith(
      expect.objectContaining({
        appId: "test-app-id",
        apiKey: "test-api-key",
        indexName: "test-index",
        routing: true,
      }),
      {}
    );
  });

  it("defaults routing to false when not provided", () => {
    render(
      <AlgoliaSearchProvider indexName="test-index">
        <TestComponent />
      </AlgoliaSearchProvider>
    );

    expect(MockedSearchProvider).toHaveBeenCalledWith(
      expect.objectContaining({
        routing: false,
      }),
      {}
    );
  });

  it("passes additional InstantSearchProps to SearchProvider", () => {
    const mockOnStateChange = jest.fn();
    const mockFuture = { preserveSharedStateOnUnmount: true };

    render(
      <AlgoliaSearchProvider
        indexName="test-index"
        onStateChange={mockOnStateChange}
        future={mockFuture}
      >
        <TestComponent />
      </AlgoliaSearchProvider>
    );

    expect(MockedSearchProvider).toHaveBeenCalledWith(
      expect.objectContaining({
        appId: "test-app-id",
        apiKey: "test-api-key",
        indexName: "test-index",
        routing: false,
        onStateChange: mockOnStateChange,
        future: mockFuture,
      }),
      {}
    );
  });

  it("uses algolia config values correctly", () => {
    render(
      <AlgoliaSearchProvider indexName="test-index">
        <TestComponent />
      </AlgoliaSearchProvider>
    );

    expect(MockedSearchProvider).toHaveBeenCalledWith(
      expect.objectContaining({
        appId: algoliaConfig.appId,
        apiKey: algoliaConfig.apiKey,
      }),
      {}
    );
  });

  it("passes children to SearchProvider", () => {
    render(
      <AlgoliaSearchProvider indexName="test-index">
        <TestComponent />
      </AlgoliaSearchProvider>
    );

    expect(MockedSearchProvider).toHaveBeenCalledWith(
      expect.objectContaining({
        children: expect.any(Object),
      }),
      {}
    );
  });

  it("handles multiple children correctly", () => {
    render(
      <AlgoliaSearchProvider indexName="test-index">
        <div data-testid="child-1">Child 1</div>
        <div data-testid="child-2">Child 2</div>
      </AlgoliaSearchProvider>
    );

    expect(screen.getByTestId("child-1")).toBeInTheDocument();
    expect(screen.getByTestId("child-2")).toBeInTheDocument();
  });

  it("renders with different index names", () => {
    const { rerender } = render(
      <AlgoliaSearchProvider indexName="index-1">
        <TestComponent />
      </AlgoliaSearchProvider>
    );

    expect(MockedSearchProvider).toHaveBeenCalledWith(
      expect.objectContaining({
        indexName: "index-1",
      }),
      {}
    );

    rerender(
      <AlgoliaSearchProvider indexName="index-2">
        <TestComponent />
      </AlgoliaSearchProvider>
    );

    expect(MockedSearchProvider).toHaveBeenCalledWith(
      expect.objectContaining({
        indexName: "index-2",
      }),
      {}
    );
  });

  it("excludes searchClient from passed props", () => {
    render(
      <AlgoliaSearchProvider indexName="test-index">
        <TestComponent />
      </AlgoliaSearchProvider>
    );

    // Verify that searchClient is not passed to SearchProvider
    // since it's omitted from the props type
    expect(MockedSearchProvider).not.toHaveBeenCalledWith(
      expect.objectContaining({
        searchClient: expect.anything(),
      }),
      {}
    );
  });
});

// Additional integration-style tests (optional)
describe("AlgoliaSearchProvider Integration", () => {
  it("should work with real SearchProvider structure", () => {
    // This test would be more valuable with a real SearchProvider
    // but serves as a placeholder for integration testing
    const mockOnStateChange = jest.fn();

    render(
      <AlgoliaSearchProvider
        indexName="test-index"
        onStateChange={mockOnStateChange}
      >
        <div>Integration test content</div>
      </AlgoliaSearchProvider>
    );

    expect(MockedSearchProvider).toHaveBeenCalledWith(
      expect.objectContaining({
        onStateChange: mockOnStateChange,
      }),
      {}
    );
  });
});
