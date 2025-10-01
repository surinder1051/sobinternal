import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import LoadMoreOfferAlgolia from "../../templates/offers/GeneralOffers/LoadMoreOffers";
import { usePagination } from "@dxp-feed/algolia";
import { useSearchParams, usePathname } from "next/navigation";

jest.mock("@dxp-feed/algolia", () => ({
    usePagination: jest.fn(),
}));

jest.mock("next/navigation", () => ({
    useSearchParams: jest.fn(),
    usePathname: jest.fn(),
}));

const mockChangeItemPerPage = jest.fn();

describe("LoadMoreOfferAlgolia", () => {
    beforeEach(() => {
        jest.clearAllMocks();
        (usePathname as jest.Mock).mockReturnValue("/offers");
        (useSearchParams as jest.Mock).mockReturnValue({
            get: (key: string) => {
                const params = {
                    tab: "more",
                    page: "1",
                    itemsPerPage: "20",
                } as any;
                return params[key];
            },
        });
    });

    it("renders Load More button when more pages exist", () => {
        (usePagination as jest.Mock).mockReturnValue({
            nbPages: 3,
            currentRefinement: 0,
            refine: jest.fn(),
            nbHits: 30,
        });

        render(
            <LoadMoreOfferAlgolia
                changeItemPerPage={mockChangeItemPerPage}
                itemPerPage={20}
            />
        );

        expect(screen.getByRole("button", { name: /load more/i })).toBeInTheDocument();
    });

    // it("disables Load More button when no more pages", () => {
    //     (usePagination as jest.Mock).mockReturnValue({
    //         nbPages: 1,
    //         currentRefinement: 0,
    //         refine: jest.fn(),
    //         nbHits: 10,
    //     });

    //     render(
    //         <LoadMoreOfferAlgolia
    //             changeItemPerPage={mockChangeItemPerPage}
    //             itemPerPage={20}
    //         />
    //     );

    //     const button = screen.getByRole("button", { name: /load more/i });
    //     expect(button).toBeInTheDocument();
    //     expect(button).toBeDisabled();
    // });

    it("calls refine and increments page on Load More click", () => {
        const refineMock = jest.fn();
        (usePagination as jest.Mock).mockReturnValue({
            nbPages: 3,
            currentRefinement: 0,
            refine: refineMock,
            nbHits: 15,
        });

        render(
            <LoadMoreOfferAlgolia
                changeItemPerPage={mockChangeItemPerPage}
                itemPerPage={10}
            />
        );

        const button = screen.getByRole("button", { name: /load more/i });
        fireEvent.click(button);
        expect(refineMock).toHaveBeenCalledWith(1);
    });

    it("does not render anything if nbHits is 0", () => {
        (usePagination as jest.Mock).mockReturnValue({
            nbPages: 0,
            currentRefinement: 0,
            refine: jest.fn(),
            nbHits: 0,
        });

        const { container } = render(
            <LoadMoreOfferAlgolia
                changeItemPerPage={mockChangeItemPerPage}
                itemPerPage={20}
            />
        );

        expect(container).toBeEmptyDOMElement();
    });
});
