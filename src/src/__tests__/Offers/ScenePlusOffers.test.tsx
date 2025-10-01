import React from "react";
import { render, screen } from "@testing-library/react";
import ScenePlusOffers from "../../templates/offers/GeneralOffers/ScenePlusOffers";

jest.mock("../../templates/offers/_components/GeneralOffers/TermOffersCard", () => ({
    __esModule: true,
    default: ({ TermsOffers }: any) => (
        <div data-testid="term-offer">Term Offer: {TermsOffers.title}</div>
    ),
}));

jest.mock("../../templates/offers/_components/GeneralOffers/ScenePlusOffersCard", () => ({
    __esModule: true,
    default: ({ scenePlusOffers }: any) => (
        <div data-testid="scene-plus-offer">
            Scene+ Offer: {scenePlusOffers.title}
        </div>
    ),
}));

describe("ScenePlusOffers", () => {
    it("renders ScenePlusOffersCard and TermOffersCard correctly", () => {
        const mockOffers = [
            {
                title: "Offer 1",
                alt: "offer1",
            },
            {
                title: "Term Offer 1",
                alt: "term1",
                offer_terms: true,
            },
        ];

        render(<ScenePlusOffers scenePlusOffers={mockOffers} />);

        expect(screen.getByText(/Scene\+ Offer: Offer 1/i)).toBeInTheDocument();
        expect(screen.getByText(/Term Offer: Term Offer 1/i)).toBeInTheDocument();
    });

    it('renders "No data found" when scenePlusOffers is empty', () => {
        render(<ScenePlusOffers scenePlusOffers={[]} />);
        expect(
            screen.getByText(/no data found/i)
        ).toBeInTheDocument();
    });
});
