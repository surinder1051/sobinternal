import { render, screen, fireEvent } from "@testing-library/react";
import ContactForm from "@/templates/contactUs/_components/ContactForm";
import { ICompanyContactForm } from "@/utils/types/contactUs";
import { contactFormData } from "@/templates/contactUs/contactUsFunction";

describe("ContactForm Component", () => {
  const mockHandleChange = jest.fn();
  const mockHandleOptionScene = jest.fn();
  const mockScene = "Scene";
  const mockOptionScene = "";
  const mockSuccess = false;

  const renderComponent = () =>
    render(
      <ContactForm
        contactformData={contactFormData as any}
        handleChange={mockHandleChange}
        handleOptionScene={mockHandleOptionScene}
        scene={mockScene}
        optionScene={mockOptionScene}
        success={mockSuccess}
      />
    );

  test("renders ContactForm component without crashing", () => {
    renderComponent();
    expect(screen.getByText("Issue Type*")).toBeInTheDocument();
  });

  test("displays success message when form is successfully submitted", () => {
    render(
      <ContactForm
        contactformData={contactFormData as any}
        handleChange={mockHandleChange}
        handleOptionScene={mockHandleOptionScene}
        scene={mockScene}
        optionScene={mockOptionScene}
        success={true}
      />
    );
    expect(
      screen.getByText(
        "Your comment / inquiry was successfully submitted. Thank you!"
      )
    ).toBeInTheDocument();
  });
});
