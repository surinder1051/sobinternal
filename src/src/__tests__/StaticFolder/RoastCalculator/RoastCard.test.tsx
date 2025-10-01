import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import RoastCard from "@/templates/roastCalculator/_components/RoastCard";

 beforeAll(() => {
  jest.spyOn(console, 'error').mockImplementation((msg) => {
    if (msg.includes('log')) return;
   });
})

jest.mock("@/components/ImageWrapper", () => {
  return function MockImageWrapper({
    src,
    alt,
    fill,
    className,
    ...props
  }: any) {
    return (
      <img
        data-testid="image-wrapper"
        src={src}
        alt={alt}
        className={className}
        data-fill={fill}
        {...props}
      />
    );
  };
});

jest.mock("@dxp-feed/ui/Box", () => ({
  Box: function MockBox({
    as = "div",
    children,
    onKeyDown,
    tabIndex,
    role,
    ...props
  }: any) {
    const Component = as;
    return (
      <Component
        onKeyDown={onKeyDown}
        tabIndex={tabIndex}
        role={role}
        data-testid="box-wrapper"
        {...props}
      >
        {children}
      </Component>
    );
  },
}));

jest.mock("@dxp-feed/ui/Card", () => ({
  Card: function MockCard({ children, className, onClick, ...props }: any) {
    return (
      <div
        data-testid="card"
        className={className}
        onClick={onClick}
        {...props}
      >
        {children}
      </div>
    );
  },
  CardHeader: function MockCardHeader({ children, className, ...props }: any) {
    return (
      <div data-testid="card-header" className={className} {...props}>
        {children}
      </div>
    );
  },
}));

jest.mock("@dxp-feed/ui/Text", () => ({
  Text: function MockText({
    as = "p",
    children,
    className,
    dangerouslySetInnerHTML,
    ...props
  }: any) {
    const Component = as;
    if (dangerouslySetInnerHTML) {
      return (
        <Component
          className={className}
          dangerouslySetInnerHTML={dangerouslySetInnerHTML}
          {...props}
        />
      );
    }
    return (
      <Component className={className} {...props}>
        {children}
      </Component>
    );
  },
}));

jest.mock("@/utils/hooks/reactUseCustomHooks", () => ({
  useState: require("react").useState,
}));

describe("RoastCard", () => {
  const mockHandleClick = jest.fn();

  const mockData = {
    title: "Classic Beef Roast",
    description: {
      html: "<p>A delicious traditional beef roast perfect for family dinners.</p>",
    },
    featuredImage: {
      _publishUrl: "/images/beef-roast.jpg",
    },
  };

  const defaultProps = {
    handleClick: mockHandleClick,
    id: 1,
    index: 0,
    data: mockData,
    selectedCard: true,
    resultCards: false,
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("renders without crashing", () => {
    render(<RoastCard {...defaultProps} />);
    expect(screen.getByTestId("card")).toBeInTheDocument();
  });

  it("renders with default props when no props provided", () => {
    render(<RoastCard />);
    expect(screen.getByTestId("card")).toBeInTheDocument();
  });

  it("displays the roast title", () => {
    render(<RoastCard {...defaultProps} />);
    expect(screen.getByText("Classic Beef Roast")).toBeInTheDocument();
  });

  it("displays the roast description as HTML", () => {
    render(<RoastCard {...defaultProps} />);
    const description = screen.getByText((content, element) => {
      return (
        element?.innerHTML ===
        "<p>A delicious traditional beef roast perfect for family dinners.</p>"
      );
    });
    expect(description).toBeInTheDocument();
  });

  it("renders image wrapper with correct props", () => {
    render(<RoastCard {...defaultProps} />);
    const image = screen.getByTestId("image-wrapper");
    expect(image).toHaveAttribute("src", "/images/beef-roast.jpg");
    expect(image).toHaveAttribute("alt", "recipes-items");
    expect(image).toHaveAttribute("data-fill", "true");
  });
  it("displays featured image when available", () => {
    render(<RoastCard {...defaultProps} />);
    const image = screen.getByTestId("image-wrapper");
    expect(image).toHaveAttribute("src", "/images/beef-roast.jpg");
  });

  it("displays placeholder image when featuredImage is null", () => {
    const propsWithoutImage = {
      ...defaultProps,
      data: {
        ...mockData,
        featuredImage: null,
      },
    };

    render(<RoastCard {...propsWithoutImage} />);
    const image = screen.getByTestId("image-wrapper");
    expect(image).toHaveAttribute("src", "/assets/placeholder-image.jpg");
  });

  it("displays placeholder image when featuredImage._publishUrl is undefined", () => {
    const propsWithoutUrl = {
      ...defaultProps,
      data: {
        ...mockData,
        featuredImage: {
          _publishUrl: undefined,
        },
      },
    };

    render(<RoastCard {...propsWithoutUrl} />);
    const image = screen.getByTestId("image-wrapper");
    expect(image).toHaveAttribute("src", "/assets/placeholder-image.jpg");
  });

  it("displays placeholder image when data is null", () => {
    const propsWithoutData = {
      ...defaultProps,
      data: null,
    };

    render(<RoastCard {...propsWithoutData} />);
    const image = screen.getByTestId("image-wrapper");
    expect(image).toHaveAttribute("src", "/assets/placeholder-image.jpg");
  });
  it("calls handleClick with correct index when card is clicked", () => {
    render(<RoastCard {...defaultProps} />);
    const card = screen.getByTestId("card");

    fireEvent.click(card);

    expect(mockHandleClick).toHaveBeenCalledWith(0);
    expect(mockHandleClick).toHaveBeenCalledTimes(1);
  });

  it("does not call handleClick when index is undefined", () => {
    const propsWithoutIndex = {
      ...defaultProps,
      index: undefined,
    };

    render(<RoastCard {...propsWithoutIndex} />);
    const card = screen.getByTestId("card");

    fireEvent.click(card);

    expect(mockHandleClick).not.toHaveBeenCalled();
  });

  it("handles click when handleClick is not a function", () => {
    const propsWithInvalidHandler = {
      ...defaultProps,
      handleClick: "not a function" as any,
    };

    expect(() => {
      render(<RoastCard {...propsWithInvalidHandler} />);
      const card = screen.getByTestId("card");
      fireEvent.click(card);
    }).not.toThrow();
  });

  it("works with default handleClick when not provided", () => {
    const propsWithoutHandler = {
      ...defaultProps,
      handleClick: undefined,
    };

    expect(() => {
      render(<RoastCard {...propsWithoutHandler} />);
      const card = screen.getByTestId("card");
      fireEvent.click(card);
    }).not.toThrow();
  });
  it("applies cursor-pointer when resultCards is true", () => {
    const propsWithResultCards = {
      ...defaultProps,
      resultCards: true,
    };

    render(<RoastCard {...propsWithResultCards} />);
    const card = screen.getByTestId("card");

    expect(card).toHaveClass("cursor-pointer");
  });

  it("applies cursor-auto when resultCards is false", () => {
    const propsWithoutResultCards = {
      ...defaultProps,
      resultCards: false,
    };

    render(<RoastCard {...propsWithoutResultCards} />);
    const card = screen.getByTestId("card");

    expect(card).toHaveClass("cursor-auto");
  });

  it("applies cursor-auto when resultCards is null", () => {
    const propsWithNullResultCards = {
      ...defaultProps,
      resultCards: null,
    };

    render(<RoastCard {...propsWithNullResultCards} />);
    const card = screen.getByTestId("card");

    expect(card).toHaveClass("cursor-auto");
  });

  it("applies grayscale filter when not selected and resultCards is true", () => {
    const propsNotSelected = {
      ...defaultProps,
      selectedCard: false,
      resultCards: true,
    };

    render(<RoastCard {...propsNotSelected} />);
    const image = screen.getByTestId("image-wrapper");

    expect(image).toHaveClass("grayscale");
  });

  it("does not apply grayscale when selected", () => {
    const propsSelected = {
      ...defaultProps,
      selectedCard: true,
      resultCards: true,
    };

    render(<RoastCard {...propsSelected} />);
    const image = screen.getByTestId("image-wrapper");

    expect(image).not.toHaveClass("grayscale");
  });

  it("does not apply grayscale when resultCards is false", () => {
    const propsNotResultCards = {
      ...defaultProps,
      selectedCard: false,
      resultCards: false,
    };

    render(<RoastCard {...propsNotResultCards} />);
    const image = screen.getByTestId("image-wrapper");

    expect(image).not.toHaveClass("grayscale");
  });

  it("applies grey text color when not selected and resultCards is true", () => {
    const propsNotSelected = {
      ...defaultProps,
      selectedCard: false,
      resultCards: true,
    };

    render(<RoastCard {...propsNotSelected} />);
    const title = screen.getByText("Classic Beef Roast");

    expect(title).toHaveClass("text-grey900");
  });

  it("does not apply grey text when selected", () => {
    const propsSelected = {
      ...defaultProps,
      selectedCard: true,
      resultCards: true,
    };

    render(<RoastCard {...propsSelected} />);
    const title = screen.getByText("Classic Beef Roast");

    expect(title).not.toHaveClass("text-grey900");
  });
  it("handles missing data gracefully", () => {
    const propsWithoutData = {
      ...defaultProps,
      data: undefined,
    };

    expect(() => render(<RoastCard {...propsWithoutData} />)).not.toThrow();
  });

  it("handles missing title in data", () => {
    const propsWithoutTitle = {
      ...defaultProps,
      data: {
        ...mockData,
        title: undefined,
      },
    };

    expect(() => render(<RoastCard {...propsWithoutTitle} />)).not.toThrow();
  });

  it("handles missing description in data", () => {
    const propsWithoutDescription = {
      ...defaultProps,
      data: {
        ...mockData,
        description: undefined,
      },
    };

    expect(() =>
      render(<RoastCard {...propsWithoutDescription} />)
    ).not.toThrow();
  });

  it("handles malformed description HTML", () => {
    const propsWithBadHTML = {
      ...defaultProps,
      data: {
        ...mockData,
        description: {
          html: "<p>Unclosed paragraph",
        },
      },
    };

    expect(() => render(<RoastCard {...propsWithBadHTML} />)).not.toThrow();
  });

  it("handles null description object", () => {
    const propsWithNullDescription = {
      ...defaultProps,
      data: {
        ...mockData,
        description: null,
      },
    };

    expect(() =>
      render(<RoastCard {...propsWithNullDescription} />)
    ).not.toThrow();
  });
  it("accepts all optional props", () => {
    const allProps = {
      handleClick: mockHandleClick,
      id: "test-id",
      index: 5,
      data: mockData,
      selectedCard: true,
      resultCards: true,
    };

    expect(() => render(<RoastCard {...allProps} />)).not.toThrow();
  });

  it("works with minimal props", () => {
    expect(() => render(<RoastCard data={mockData} />)).not.toThrow();
  });

  it("works with no props at all", () => {
    expect(() => render(<RoastCard />)).not.toThrow();
  });
  it("handles multiple rapid clicks correctly", () => {
    render(<RoastCard {...defaultProps} />);
    const card = screen.getByTestId("card");

    fireEvent.click(card);
    fireEvent.click(card);
    fireEvent.click(card);

    expect(mockHandleClick).toHaveBeenCalledTimes(3);
    expect(mockHandleClick).toHaveBeenCalledWith(0);
  });
});
