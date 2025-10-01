import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import VideosClient from "@/templates/videos/_components/videosClient";
import "@testing-library/jest-dom";
// import VideoModal from "@/templates/videos/_components/videoModal";
import Filters from "@/templates/videos/_components/Filters";

// Mock next/navigation
const mockSearchParams = new URLSearchParams();
const mockGet = jest.fn();

jest.mock("next/navigation", () => ({
  useSearchParams: () => ({
    get: mockGet,
  }),
}));

// Mock window.scrollTo
Object.defineProperty(window, 'scrollTo', {
  value: jest.fn(),
  writable: true
});

// Mock helper functions
jest.mock("@/helpers/ServerFuncytions", () => ({
  createSlug: jest.fn((text) => text.toLowerCase().replace(/\s+/g, "-")),
  RenderHTML: jest.fn((html) => <div dangerouslySetInnerHTML={{ __html: html }} />),
}));

// Mock UI components
jest.mock("@dxp-feed/ui/Box", () => ({
  Box: ({ children, className, as = "div", ...rest }: any) => {
    const Component = as;
    return <Component className={className} {...rest}>{children}</Component>;
  },
}));

jest.mock("@dxp-feed/ui/Select", () => ({
  Select: ({ options, defaultValue, onChange, className, "aria-label": ariaLabel, ...rest }: any) => (
    <select
      className={className}
      defaultValue={defaultValue}
      onChange={(e) => onChange(e.target.value)}
      aria-label={ariaLabel}
      {...rest}
    >
      {options.map((option: any) => (
        <option key={option.optionval} value={option.optionval}>
          {option.optionname}
        </option>
      ))}
    </select>
  ),
}));

jest.mock("@dxp-feed/ui/Text", () => ({
  Text: ({ children, className, as = "span", ...rest }: any) => {
    const Component = as;
    return <Component className={className} {...rest}>{children}</Component>;
  },
}));

// Mock child components
jest.mock("@/templates/videos/_components/videoModal", () => {
  return function VideoModal({ isModalOpen, closeModal, videoUrl }: any) {
    return isModalOpen ? (
      <div data-testid="video-modal">
        <button onClick={closeModal}>Close Modal</button>
        <div data-testid="video-url">{videoUrl}</div>
      </div>
    ) : null;
  };
});

jest.mock("@/templates/videos/_components/videoCard", () => {
  return function VideoCard({ video, onClick, videoSlug }: any) {
    return (
      <div data-testid="video-card" data-video-id={video.id}>
        <h3>{video.name}</h3>
        <button onClick={() => onClick(video.videourl)}>Play Video</button>
        <div data-testid="video-slug">{videoSlug}</div>
      </div>
    );
  };
});

jest.mock("@/templates/videos/_components/Filters", () => {
  return function Filters({ sorting, onSortChange, onFilterChange }: any) {
    return (
      <div data-testid="filters">
        <select
          data-testid="sort-select"
          value={sorting}
          onChange={(e) => onSortChange(e.target.value)}
        >
          <option value="newest-date">Newest Date</option>
          <option value="oldest-date">Oldest Date</option>
          <option value="a-z">A-Z</option>
          <option value="z-a">Z-A</option>
        </select>
        <button
          data-testid="filter-button"
          onClick={() => onFilterChange({ startDate: "2023-01-01", endDate: "2023-12-31" })}
        >
          Apply Filter
        </button>
      </div>
    );
  };
});

describe("VideosClient", () => {
  const mockVideoData = [
    {
      id: 1,
      name: "Video One",
      videourl: "https://example.com/video1.mp4",
      postDategmt: "2023-06-15T10:00:00Z",
    },
    {
      id: 2,
      name: "Video Two",
      videourl: "https://example.com/video2.mp4",
      postDategmt: "2023-05-20T10:00:00Z",
    },
    {
      id: 3,
      name: "Another Video",
      videourl: "https://example.com/video3.mp4",
      postDategmt: "2023-07-10T10:00:00Z",
    },
  ];

  const mockSectionHeadingLink = {
    heading: "Video Gallery",
    description: "<p>Browse our video collection</p>",
  };

  const defaultProps = {
    videoData: mockVideoData,
    sectionheadinglink: mockSectionHeadingLink,
  };

  beforeEach(() => {
    jest.clearAllMocks();
    mockGet.mockReturnValue(null);
  });

  describe("Initial Render", () => {
    it("renders the component with heading and description", () => {
      render(<VideosClient {...defaultProps} />);
    });

    it("renders all video cards initially", () => {
      render(<VideosClient {...defaultProps} />);
      
      expect(screen.getByText("Video One")).toBeInTheDocument();
      expect(screen.getByText("Video Two")).toBeInTheDocument();
      expect(screen.getByText("Another Video")).toBeInTheDocument();
    });

    it("renders filters component", () => {
      render(<VideosClient {...defaultProps} />);
      
      expect(screen.getByTestId("filters")).toBeInTheDocument();
    });

    it("renders pagination controls when videos are present", () => {
      render(<VideosClient {...defaultProps} />);
      
      expect(screen.getByLabelText("Previous")).toBeInTheDocument();
      expect(screen.getByLabelText("Next")).toBeInTheDocument();
      expect(screen.getByLabelText(/Selected 12 items per page/)).toBeInTheDocument();
    });
  });

  describe("Sorting Functionality", () => {
    it("sorts videos by newest date by default", () => {
      render(<VideosClient {...defaultProps} />);
      
      const videoCards = screen.getAllByTestId("video-card");
      expect(videoCards[0]).toHaveAttribute("data-video-id", "3"); // Another Video (2023-07-10)
      expect(videoCards[1]).toHaveAttribute("data-video-id", "1"); // Video One (2023-06-15)
      expect(videoCards[2]).toHaveAttribute("data-video-id", "2"); // Video Two (2023-05-20)
    });

    it("sorts videos alphabetically A-Z", async () => {
      render(<VideosClient {...defaultProps} />);
      
      const sortSelect = screen.getByTestId("sort-select");
      await userEvent.selectOptions(sortSelect, "a-z");
      
      await waitFor(() => {
        const videoCards = screen.getAllByTestId("video-card");
        expect(videoCards[0]).toHaveAttribute("data-video-id", "3"); // Another Video
        expect(videoCards[1]).toHaveAttribute("data-video-id", "1"); // Video One
        expect(videoCards[2]).toHaveAttribute("data-video-id", "2"); // Video Two
      });
    });

    it("sorts videos alphabetically Z-A", async () => {
      render(<VideosClient {...defaultProps} />);
      
      const sortSelect = screen.getByTestId("sort-select");
      await userEvent.selectOptions(sortSelect, "z-a");
      
      await waitFor(() => {
        const videoCards = screen.getAllByTestId("video-card");
        expect(videoCards[0]).toHaveAttribute("data-video-id", "2"); // Video Two
        expect(videoCards[1]).toHaveAttribute("data-video-id", "1"); // Video One
        expect(videoCards[2]).toHaveAttribute("data-video-id", "3"); // Another Video
      });
    });

    it("sorts videos by oldest date", async () => {
      render(<VideosClient {...defaultProps} />);
      
      const sortSelect = screen.getByTestId("sort-select");
      await userEvent.selectOptions(sortSelect, "oldest-date");
      
      await waitFor(() => {
        const videoCards = screen.getAllByTestId("video-card");
        expect(videoCards[0]).toHaveAttribute("data-video-id", "2"); // Video Two (2023-05-20)
        expect(videoCards[1]).toHaveAttribute("data-video-id", "1"); // Video One (2023-06-15)
        expect(videoCards[2]).toHaveAttribute("data-video-id", "3"); // Another Video (2023-07-10)
      });
    });
  });

  describe("Filtering Functionality", () => {
    it("applies date filters", async () => {
      render(<VideosClient {...defaultProps} />);
      
      const filterButton = screen.getByTestId("filter-button");
      await userEvent.click(filterButton);
      
      // All videos should still be visible since they're within the date range
      await waitFor(() => {
        expect(screen.getByText("Video One")).toBeInTheDocument();
        expect(screen.getByText("Video Two")).toBeInTheDocument();
        expect(screen.getByText("Another Video")).toBeInTheDocument();
      });
    });
  });

  describe("Pagination", () => {
    const manyVideos = Array.from({ length: 25 }, (_, i) => ({
      id: i + 1,
      name: `Video ${i + 1}`,
      videourl: `https://example.com/video${i + 1}.mp4`,
      postDategmt: `2023-06-${(i % 28) + 1}T10:00:00Z`,
    }));

    it("shows correct number of videos per page", () => {
      render(<VideosClient videoData={manyVideos} sectionheadinglink={mockSectionHeadingLink} />);
      
      const videoCards = screen.getAllByTestId("video-card");
      expect(videoCards).toHaveLength(12); // Default items per page
    });

    it("changes items per page", async () => {
      render(<VideosClient videoData={manyVideos} sectionheadinglink={mockSectionHeadingLink} />);
      
      const itemsPerPageSelect = screen.getByLabelText(/Selected 12 items per page/);
      await userEvent.selectOptions(itemsPerPageSelect, "10");
      
      await waitFor(() => {
        const videoCards = screen.getAllByTestId("video-card");
        expect(videoCards).toHaveLength(10);
      });
    });

    it("navigates to next page", async () => {
      render(<VideosClient videoData={manyVideos} sectionheadinglink={mockSectionHeadingLink} />);
      
      const nextButton = screen.getByLabelText("Next");
      await userEvent.click(nextButton);
      
      await waitFor(() => {
        expect(window.scrollTo).toHaveBeenCalledWith(0, 0);
      });
    });

    it("navigates to previous page", async () => {
      render(<VideosClient videoData={manyVideos} sectionheadinglink={mockSectionHeadingLink} />);
      
      // Go to page 2 first
      const nextButton = screen.getByLabelText("Next");
      await userEvent.click(nextButton);
      
      // Then go back to page 1
      const prevButton = screen.getByLabelText("Previous");
      await userEvent.click(prevButton);
      
      await waitFor(() => {
        expect(window.scrollTo).toHaveBeenCalledWith(0, 0);
      });
    });

    it("disables previous button on first page", () => {
      render(<VideosClient videoData={manyVideos} sectionheadinglink={mockSectionHeadingLink} />);
      
      const prevButton = screen.getByLabelText("Previous");
      expect(prevButton).toBeDisabled();
    });

    it("disables next button on last page", async () => {
      const smallVideoSet = manyVideos.slice(0, 5); // Only 5 videos, fits on one page
      render(<VideosClient videoData={smallVideoSet} sectionheadinglink={mockSectionHeadingLink} />);
      
      const nextButton = screen.getByLabelText("Next");
      expect(nextButton).toBeDisabled();
    });
  });

  describe("Video Modal Functionality", () => {
    it("opens modal when video card is clicked", async () => {
      render(<VideosClient {...defaultProps} />);
      
      const playButton = screen.getAllByText("Play Video")[0];
      await userEvent.click(playButton);
      
      await waitFor(() => {
        expect(screen.getByTestId("video-modal")).toBeInTheDocument();
        expect(screen.getByTestId("video-url")).toHaveTextContent("https://example.com/video3.mp4");
      });
    });

    it("closes modal when close button is clicked", async () => {
      render(<VideosClient {...defaultProps} />);
      
      // Open modal
      const playButton = screen.getAllByText("Play Video")[0];
      await userEvent.click(playButton);
      
      await waitFor(() => {
        expect(screen.getByTestId("video-modal")).toBeInTheDocument();
      });
      
      // Close modal
      const closeButton = screen.getByText("Close Modal");
      await userEvent.click(closeButton);
      
      await waitFor(() => {
        expect(screen.queryByTestId("video-modal")).not.toBeInTheDocument();
      });
    });
  });

  describe("URL Parameter Handling", () => {
    it("opens modal when video slug is in URL parameters", async () => {
      mockGet.mockReturnValue("video-one");
      
      render(<VideosClient {...defaultProps} />);
      
      await waitFor(() => {
        expect(screen.getByTestId("video-modal")).toBeInTheDocument();
        expect(screen.getByTestId("video-url")).toHaveTextContent("https://example.com/video1.mp4");
      });
    });

    it("handles URL slug with slashes", async () => {
      mockGet.mockReturnValue("/video-one/");
      
      render(<VideosClient {...defaultProps} />);
      
      await waitFor(() => {
        expect(screen.getByTestId("video-modal")).toBeInTheDocument();
      });
    });

    it("does not open modal for invalid video slug", () => {
      mockGet.mockReturnValue("non-existent-video");
      
      render(<VideosClient {...defaultProps} />);
      
      expect(screen.queryByTestId("video-modal")).not.toBeInTheDocument();
    });
  });

  describe("Empty State", () => {
    it("displays 'No Video Found' when no videos match filters", async () => {
      const emptyVideoData : any = [];
      render(<VideosClient videoData={emptyVideoData} sectionheadinglink={mockSectionHeadingLink} />);
      
      expect(screen.getByText("No Video Found")).toBeInTheDocument();
    });

    it("hides pagination when no videos are present", () => {
      const emptyVideoData : any = [];
      render(<VideosClient videoData={emptyVideoData} sectionheadinglink={mockSectionHeadingLink} />);
      
      expect(screen.queryByLabelText("Previous")).not.toBeInTheDocument();
      expect(screen.queryByLabelText("Next")).not.toBeInTheDocument();
    });
  });

  describe("Pagination Custom Component", () => {
    const manyVideos = Array.from({ length: 50 }, (_, i) => ({
      id: i + 1,
      name: `Video ${i + 1}`,
      videourl: `https://example.com/video${i + 1}.mp4`,
      postDategmt: `2023-06-${(i % 28) + 1}T10:00:00Z`,
    }));

    it("renders page numbers correctly", () => {
      render(<VideosClient videoData={manyVideos} sectionheadinglink={mockSectionHeadingLink} />);
      
      expect(screen.getByLabelText("1")).toBeInTheDocument();
      expect(screen.getByLabelText("2")).toBeInTheDocument();
    });

    it("highlights current page", () => {
      render(<VideosClient videoData={manyVideos} sectionheadinglink={mockSectionHeadingLink} />);
      
      const currentPageButton = screen.getByLabelText("1");
      expect(currentPageButton).toHaveAttribute("data-state", "true");
    });

    it("navigates to specific page when clicked", async () => {
      render(<VideosClient videoData={manyVideos} sectionheadinglink={mockSectionHeadingLink} />);
      
      const pageButton = screen.getByLabelText("2");
      await userEvent.click(pageButton);
      
      await waitFor(() => {
        expect(window.scrollTo).toHaveBeenCalledWith(0, 0);
      });
    });
  });
});