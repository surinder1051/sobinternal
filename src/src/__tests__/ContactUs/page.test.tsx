import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { act } from "react-dom/test-utils";
import { useForm } from "react-hook-form";
import ContactForm from "@/templates/entertainingContactUs/contactForm";

jest.mock("react-hook-form", () => ({
  ...jest.requireActual("react-hook-form"),
  useForm: jest.fn(),
}));

describe("ContactForm Component", () => {
  beforeEach(() => {
    (useForm as jest.Mock).mockReturnValue({
      register: jest.fn(() => ({ onChange: jest.fn(), ref: jest.fn() })), // Simulate react-hook-form
      handleSubmit: jest.fn((fn) => fn),
      formState: { errors: {} },
    });
    jest.spyOn(console, "log").mockImplementation(() => {});
    HTMLFormElement.prototype.requestSubmit = function () {
      fireEvent.submit(this);
    };
  });
  afterEach(() => {
    jest.clearAllMocks();
  });

  it("renders the form fields correctly", () => {
    render(<ContactForm />);

    expect(screen.getByPlaceholderText("Full Name *")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Email Address*")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Phone Number*")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Store Name*")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Subject*")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Message*")).toBeInTheDocument();
    expect(screen.getByText("Send")).toBeInTheDocument();
  });

  it("should updates input values when typing", async () => {
    render(<ContactForm />);
    const fullNameInput: any = screen.getByPlaceholderText("Full Name *");
    await act(async () => {
      fireEvent.change(fullNameInput, {
        target: { name: "fullName", value: "John Doe" },
      });
    });
    expect(fullNameInput.value).toBe("John Doe");

    const emailInput: any = screen.getByPlaceholderText("Email Address*");
    await act(async () => {
      fireEvent.change(emailInput, {
        target: { name: "email", value: "john@example.com" },
      });
    });
    expect(emailInput.value).toBe("john@example.com");

    const phone: any = screen.getByPlaceholderText("Phone Number*");
    await act(async () => {
      fireEvent.change(phone, {
        target: { name: "phone", value: "123456789" },
      });
    });
    expect(phone.value).toBe("123456789");

    const store: any = screen.getByPlaceholderText("Store Name*");
    await act(async () => {
      fireEvent.change(store, {
        target: { name: "storeName", value: "My Store" },
      });
    });
    expect(store.value).toBe("My Store");

    const subject: any = screen.getByPlaceholderText("Subject*");
    await act(async () => {
      fireEvent.change(subject, {
        target: { name: "subject", value: "General Inquiry" },
      });
    });
    expect(subject.value).toBe("General Inquiry");

    const message: any = screen.getByPlaceholderText("Message*");
    await act(async () => {
      fireEvent.change(message, {
        target: { name: "message", value: "Hello, I have a question." },
      });
    });
    expect(message.value).toBe("Hello, I have a question.");

    // Find the dropdown button for province
    const dropdownButton = screen.getByRole("button", { name: /province\*/i });
    fireEvent.click(dropdownButton);
    const provinceOption = await screen.findByRole("option", {
      name: "Province 1",
    });
    fireEvent.click(provinceOption);
    await waitFor(() => expect(dropdownButton).toHaveTextContent("Province 1"));
  });

  it("submits the form with entered values", async () => {
    render(<ContactForm />);

    const fullNameInput = screen.getByPlaceholderText("Full Name *");
    const emailInput = screen.getByPlaceholderText("Email Address*");
    const phoneInput = screen.getByPlaceholderText("Phone Number*");
    const storeNameInput = screen.getByPlaceholderText("Store Name*");
    const subjectInput = screen.getByPlaceholderText("Subject*");
    const messageInput = screen.getByPlaceholderText("Message*");

    fireEvent.change(fullNameInput, {
      target: { name: "fullName", value: "John Doe" },
    });
    fireEvent.change(emailInput, {
      target: { name: "email", value: "john@example.com" },
    });
    fireEvent.change(phoneInput, {
      target: { name: "phone", value: "123456789" },
    });
    fireEvent.change(storeNameInput, {
      target: { name: "storeName", value: "My Store" },
    });
    fireEvent.change(subjectInput, {
      target: { name: "subject", value: "General Inquiry" },
    });
    fireEvent.change(messageInput, {
      target: { name: "message", value: "Hello, I have a question." },
    });

    const submitButton = screen.getByText("Send");

    await act(async () => {
      fireEvent.click(submitButton);
    });

    expect(console.log).toHaveBeenCalledWith(
      "Form submitted:",
      {
        fullName: "John Doe",
        email: "john@example.com",
        phone: "123456789",
        province: "",
        storeName: "My Store",
        category: "",
        subject: "General Inquiry",
        message: "Hello, I have a question.",
      },
      expect.any(Object)
    );
  });
});