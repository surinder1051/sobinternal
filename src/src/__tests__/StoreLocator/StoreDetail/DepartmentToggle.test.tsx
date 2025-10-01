import { render, screen, within } from "@testing-library/react";
import DepartmentsToggle from "@/templates/storeDetail/DepartmentsToggle";
import { IDepartment } from "@/utils/types/storeLocator";
export const getByPartialText = (text: string) =>
  screen.getByText((content) => content.includes(text));


describe("DepartmentsToggle Component", () => {
  const mockCloseDepartment = jest.fn();
  const baseDepartment: IDepartment = {
    name: "Bakery",
    manager: {
      name: "John Doe",
      proprietor: {
        name: "Jane Smith",
        address: {
          street: "123 Main St",
          city: "Toronto",
          province: "ON",
          postalCode: "M1A 2B3",
          address1:
            "Sobeys Pharmacy Group, Head Office</br>\r\nJim Johnston, VP &amp; GM Pharmacy</br>\r\nUnit 1 - 535 Portland Street</br>\r\nDartmouth, Nova Scotia, B2Y 4B1</br>\r\nTel: (902) 468-1000</br></br>\r\n<strong>Please note:</strong>The licensee is required to provide, on the request of a patient, the name and practice permit number of any regulated member who provides a pharmacy service to the patient or who engages in the practice of pharmacy with respect to a patient.\r\n",
        },
        contact: {
          phone: "123-456-7890",
          VP: "555-555-5555",
        },
      },
      photo: "",
    },
    email: "bakery@example.com",
    phone: "987-654-3210",
    fax: "111-222-3333",
    hours: {
      Monday: "09:00 AM - 06:00 PM",
      Tuesday: "09:00 AM - 06:00 PM",
    },
    description: "<strong>Freshly baked goods daily!</strong>",
    ctaURL: "https://example.com/image.jpg",
    showDepartmentDetails: false,
    showCustomCTA: false,
    tollFreePhone: "",
    licenseNumber: "",
    is24h: false,
    exceptionHours: {
      holiday: {
        name: "",
        date: "",
        isRecurring: "",
        isClosed: "",
        openTime: "",
        closeTime: "",
      },
    },
    certificate: "",
    ctaText: "",
    ariaLabel: "",
    type: ""
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe("Contact and Manager Info", () => {
    it("shows manager details", () => {
      render(
        <DepartmentsToggle
          selectedDepartment={baseDepartment}
          closeDepartment={mockCloseDepartment}
          key={""}
        />
      );
      expect(screen.getByText("Manager")).toBeInTheDocument();
      expect(screen.getByText("John Doe")).toBeInTheDocument();
    });

    it("shows contact details", () => {
      render(
        <DepartmentsToggle
          selectedDepartment={baseDepartment}
          closeDepartment={mockCloseDepartment}
          key={""}
        />
      );
      expect(screen.getByText("Phone")).toBeInTheDocument();
      expect(
        screen.getByText((text) => text.includes("987-654-3210"))
      ).toBeInTheDocument();
      expect(screen.getByText("Fax")).toBeInTheDocument();
      expect(
        screen.getByText((text) => text.includes("111-222-3333"))
      ).toBeInTheDocument();
    });

    it("handles missing manager gracefully", () => {
      const department = { ...baseDepartment, manager: undefined } as any;
      render(
        <DepartmentsToggle
          selectedDepartment={department}
          closeDepartment={mockCloseDepartment}
          key={""}
        />
      );
      expect(screen.queryByText("Manager")).not.toBeInTheDocument();
    });

    it("handles missing proprietor gracefully", () => {
      const department = {
        ...baseDepartment,
        manager: { ...baseDepartment.manager, proprietor: undefined },
      } as any;
      render(
        <DepartmentsToggle
          selectedDepartment={department}
          closeDepartment={mockCloseDepartment}
          key={""}
        />
      );
      expect(screen.queryByText("Proprietor")).not.toBeInTheDocument();
    });

    it("handles missing contact info", () => {
      const department = { ...baseDepartment, phone: "", fax: "" };
      render(
        <DepartmentsToggle
          selectedDepartment={department}
          closeDepartment={mockCloseDepartment}
          key={""}
        />
      );
      expect(screen.queryByText("Phone")).not.toBeInTheDocument();
      expect(screen.queryByText("Fax")).not.toBeInTheDocument();
    });
  });

  describe("Hours & Description", () => {
  
    it("handles empty hours", () => {
      const department = { ...baseDepartment, hours: {} };
      render(
        <DepartmentsToggle
          selectedDepartment={department}
          closeDepartment={mockCloseDepartment}
          key={""}
        />
      );
      expect(screen.queryByText("Monday :")).not.toBeInTheDocument();
    });

    it("renders description HTML", () => {
      render(
        <DepartmentsToggle
          selectedDepartment={baseDepartment}
          closeDepartment={mockCloseDepartment}
          key={""}
        />
      );
      expect(
        screen.getByText(/Freshly baked goods daily!/)
      ).toBeInTheDocument();
    });

    it("handles missing description", () => {
      const department = { ...baseDepartment, description: "" };
      render(
        <DepartmentsToggle
          selectedDepartment={department}
          closeDepartment={mockCloseDepartment}
          key={""}
        />
      );
      expect(
        screen.queryByText(/Freshly baked goods daily!/)
      ).not.toBeInTheDocument();
    });
  });

  describe("CTA Image", () => {
    it("handles missing CTA image", () => {
      const department = { ...baseDepartment, ctaURL: "" };
      render(
        <DepartmentsToggle
          selectedDepartment={department}
          closeDepartment={mockCloseDepartment}
          key={""}
        />
      );
      expect(screen.queryByRole("img")).not.toBeInTheDocument();
    });
  });
});
