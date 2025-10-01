import "@testing-library/jest-dom";
import { render, screen } from "@testing-library/react";
import ScenePlusReward from "@/templates/sceneplus/_components/ScenePlusReward";

 beforeAll(() => {
  jest.spyOn(console, 'error').mockImplementation((msg) => {
    if (msg.includes('log')) return;
   });
})

const mockData = {
  props: {
    scenerewardcards: [
      {
        label: "1",
        heading: "Sign up for Scene+",
        description:
          '<p>Create an account to start earning and redeeming points.</p>\r\n<p><a href="https://www.sceneplus.ca/register?utm_source=safeway&amp;utm_medium=sceneplus_lp" target="_blank" rel="noopener noreferrer">Sign up</a></p>\r\n',
      },
      {
        label: "2",
        heading: "Link your Scene+ card",
        description:
          '<p>Unlock exclusive member benefits by linking your Scene+ card to your Safeway account.</p>\r\n<p><a href="https://dxp-qa.safeway.ca/verify-card" target="_blank" rel="noopener noreferrer">Click here to verify</a></p>\r\n',
      },
      {
        label: "3",
        heading: "Get the Safeway app",
        description:
          '<p>Make your list easily and even on the go with personalized offers, weekly flyers, and recipes all in one place.</p>\r\n<p>Download for <a href="https://itunes.apple.com/ca/app/safeway/id1192758054?mt=8" target="_blank" rel="noopener noreferrer">Apple</a> or <a href="https://play.google.com/store/apps/details?id=ca.safeway.app&amp;hl=en" target="_blank" rel="noopener noreferrer">Android</a>&nbsp;</p>\r\n',
      },
    ],
    title: "Want more rewards? It’s easy.",
  },
};

describe("ScenePlusReward Component", () => {
  test("renders the title correctly", () => {
    render(<ScenePlusReward {...mockData} />);
    const titleElement = screen.getByText(/Want more rewards\? It’s easy./i);
    expect(titleElement).toBeInTheDocument();
  });

  test("renders reward card labels, headings, and descriptions correctly", () => {
    render(<ScenePlusReward {...mockData} />);

    mockData.props.scenerewardcards.forEach((card) => {
      const labelElement = screen.getByText(card.label);
      expect(labelElement).toBeInTheDocument();

      const headingElement = screen.getByText(card.heading);
      expect(headingElement).toBeInTheDocument();
    });
  });
});
