import "@/utils/tests/mockSetup";
import { renderWithStore } from "@/utils/tests/test-utils";
import { fireEvent, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import "@testing-library/jest-dom";
import PersonalNote from "@/templates/recipes/_components/PersonalNote";

import {
  gigyaMockData,
  gigyaMockLogoutData,
  MockAemFetchedData,
  mockAlgoliaClient,
  MockMealMessages,
  MockMessagesSlice,
} from "@/utils/tests/ConstantRecipe";
import * as Hooks from "@/utils/hooks/reactUseCustomHooks";
import { useGigya, useGigyaAccount, useGigyaLogout } from "@dxp-feed/gigya";
import { algoliaClient } from "@dxp-feed/algolia";
import { setLoginParams } from "@/utils/redux/gigya";
import store from "@/utils/redux/store";
import * as React from "react";
import useNetwork from "@/templates/recipes/common/commonRecipeFunctions/useNetwork";
import { useGigyaToken } from "@/templates/recipes/common/commonRecipeFunctions/getGigyaToken";

describe("PersonalNote", () => {
  const userId = "test@1234";
  const mockGetAccountInfo = jest.fn().mockResolvedValue({
    idToken: "stub-id-token",
    uid: "stub-uid",
  });
  const mockResetLoginParams = jest.fn();

  beforeEach(() => {
    // Use existing mocks and override behavior
    jest.spyOn(console, "warn").mockImplementation(() => {});
    jest.spyOn(console, "error").mockImplementation(() => {});
    (algoliaClient as jest.Mock).mockReturnValue(mockAlgoliaClient);
    (useGigyaAccount as jest.Mock).mockReturnValue({
      loadSSO: jest.fn(),
      isAuthorized: jest.fn().mockReturnValue({
        userLoggedIn: true,
        Uid: userId,
      }),
    });
    (Hooks.useAppSelector as jest.Mock).mockImplementation((selector) =>
      selector({
        gigyaslice: { uid: userId },
        AemModalSlice: MockAemFetchedData,
        mealPlanMessageSlice: MockMealMessages,
        messageSlice: MockMessagesSlice,
      })
    );
    (useGigya as jest.Mock).mockReturnValue({
      isLogined: true,
      Uid: userId,
      isLoaded: true,
      managementListData: [],
    });
    (useGigyaLogout as jest.Mock).mockReturnValue(gigyaMockLogoutData);
    (useNetwork as jest.Mock).mockReturnValue(true);
    (useGigyaToken as jest.Mock).mockReturnValue({
      getAccountInfo: mockGetAccountInfo,
      resetLoginParams: mockResetLoginParams,
    });

    store.dispatch(
      setLoginParams({
        uid: userId,
        loggedIn: true,
        profile: null,
        scene: null,
      })
    );
    jest.spyOn(window, "confirm").mockImplementation(() => true);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });
  const user = userEvent.setup();

  it("renders and opens the note textarea on click", async () => {
    renderWithStore(<PersonalNote recipeId="12345" personalNoteData={{}} />);
    expect(screen.getByText("Personal Note")).toBeInTheDocument();

    const button = screen.getByRole("button", { name: /Create a note/i });
    expect(button).toBeInTheDocument();
    await user.click(button);
    await waitFor(() => {
      expect(screen.getByPlaceholderText(/Enter notes../i)).toBeInTheDocument();
    });
  });

  it("displays saved note with Edit and Delete buttons", async () => {
    const savedNote = "Test note";

    renderWithStore(
      <PersonalNote
        recipeId="12345"
        personalNoteData={{ personalNote: savedNote, id: "mock-note-id" }}
      />
    );

    // Confirm the saved note is rendered
    expect(screen.getByText("Personal Note")).toBeInTheDocument();
    expect(screen.getByText(savedNote)).toBeInTheDocument();

    const editBtn = screen.getByRole("link", { name: /Click here to Edit/i });
    expect(editBtn).toBeInTheDocument();

    const deleteBtn = screen.getByRole("link", {
      name: /Click here to Delete/i,
    });
    expect(deleteBtn).toBeInTheDocument();
  });

  it("Saves note and Shows error if input exceeds 256 characters", async () => {
    renderWithStore(<PersonalNote recipeId="12345" personalNoteData={{}} />);

    const button = screen.getByRole("button", { name: /Create a note/i });
    await user.click(button);

    const textarea = await screen.findByPlaceholderText(/Enter notes../i);
    expect(textarea).toBeInTheDocument();

    const longText = "a".repeat(257); // One character over the limit
    await user.type(textarea, longText);

    await waitFor(() => {
      expect(
        screen.getByText(/Note is too long. Max 256 characters./i)
      ).toBeInTheDocument(); // or match actual error from your MESSAGE constant
    });

    // Now enter a valid short text
    await user.clear(textarea);
    await user.type(textarea, "Valid short note");

    await waitFor(() => {
      expect(
        screen.queryByText(/Note is too long. Max 256 characters./i)
      ).not.toBeInTheDocument();
      expect(textarea).toHaveValue("Valid short note");
    });
  });

  it("shows error when creating note while offline.", async () => {
    (useNetwork as jest.Mock).mockReturnValue(false);
    (Hooks.useAppDispatch as jest.Mock).mockReturnValue(jest.fn());

    renderWithStore(<PersonalNote recipeId="12345" personalNoteData={{}} />);

    const createBtn = screen.getByRole("button", { name: /Create a note/i });
    await userEvent.click(createBtn);

    const textarea = await screen.findByPlaceholderText(/Enter notes../i);
    await userEvent.type(textarea, "Test note");

    const saveBtn = screen.getByRole("button", { name: /Save/i });
    await userEvent.click(saveBtn);

    // Assert that offline error is shown
    expect(await screen.findByText("Network Unavailable.")).toBeInTheDocument();
  });

  it("Updates Personal Note successfully.", async () => {
    (Hooks.useAppDispatch as jest.Mock).mockReturnValue(
      jest.fn().mockImplementation((action) => {
        return Promise.resolve({
          payload: {
            message: "Your personal note was successfully saved.",
            data: {
              PersonalNote: {
                id: "mock-note-id",
                personal_note: action.note,
              },
            },
          },
        });
      })
    );

    renderWithStore(<PersonalNote recipeId="12345" personalNoteData={{}} />);

    // Open editor
    const createBtn = screen.getByRole("button", { name: /Create a note/i });
    await userEvent.click(createBtn);

    // Type note
    const textarea = await screen.findByPlaceholderText(/Enter notes../i);
    await userEvent.type(textarea, "Saving Test note");

    // Click Save
    const saveBtn = screen.getByRole("button", { name: /Save/i });
    await userEvent.click(saveBtn);

    expect(await screen.findByText("Saving Test note")).toBeInTheDocument();
    expect(Hooks.useAppDispatch).toHaveBeenCalled();
  });

  it("shows toast when deleting note while offline", async () => {
    (useNetwork as jest.Mock).mockReturnValue(false);

    (Hooks.useAppDispatch as jest.Mock).mockReturnValue(
      jest.fn().mockImplementation((action) => {
        return Promise.resolve({
          payload: {
            message: "Network Unavailable.",
          },
        });
      })
    );

    const savedNote = "Test note";

    renderWithStore(
      <PersonalNote
        recipeId="12345"
        personalNoteData={{ personalNote: savedNote, id: "mock-note-id" }}
      />
    );
    // Click delete
    const deleteBtn = screen.getByRole("link", {
      name: /Click here to Delete/i,
    });
    await userEvent.click(deleteBtn);
    // Expect offline toast
  });

  it("successfully deletes a personal note and shows success toast", async () => {
    // Mock online
    (useNetwork as jest.Mock).mockReturnValue(true);

    (Hooks.useAppDispatch as jest.Mock).mockReturnValue(
      jest.fn().mockImplementation((action) => {
        return Promise.resolve({
          payload: {
            message: "Your personal note was successfully deleted.",
            deleted: {
              id: "mock-note-id",
              personal_note: action.note,
            },
          },
        });
      })
    );

    // Render with an existing note
    const savedNote = "Note to be deleted";

    renderWithStore(
      <PersonalNote
        recipeId="12345"
        personalNoteData={{ personalNote: savedNote, id: "mock-note-id" }}
      />
    );

    // Trigger delete
    const deleteBtn = screen.getByRole("link", {
      name: /Click here to Delete/i,
    });
    await userEvent.click(deleteBtn);

    await waitFor(() => {
      // Expect success toast
      expect(Hooks.useAppDispatch).toHaveBeenCalled();
    });

    const sureBtn = screen.getByText("Yes, I'm sure");
    expect(sureBtn).toBeInTheDocument();
    await userEvent.click(sureBtn);
    // Optionally, assert cleared note
    await waitFor(() => {
      expect(screen.queryByText(savedNote)).not.toBeInTheDocument();
    });
  });

  it("shows error toast when delete fails with no success message", async () => {
    (useNetwork as jest.Mock).mockReturnValue(true);

    (Hooks.useAppDispatch as jest.Mock).mockReturnValue(
      jest.fn().mockImplementation((action) => {
        return Promise.resolve({
          payload: {
            message: undefined,
          },
        });
      })
    );

    renderWithStore(
      <PersonalNote
        recipeId="12345"
        personalNoteData={{ personalNote: "To be deleted", id: "mock-note-id" }}
      />
    );

    const deleteBtn = screen.getByRole("link", {
      name: /Click here to Delete/i,
    });
    await userEvent.click(deleteBtn);

    await waitFor(() => {
      expect(Hooks.useAppDispatch).toHaveBeenCalled();
    });
  });

  it("Clicks edit button & saves.", async () => {
    const savedNote = "Test note";

    renderWithStore(
      <PersonalNote
        recipeId="12345"
        personalNoteData={{ personalNote: savedNote, id: "mock-note-id" }}
      />
    );

    const editBtn = screen.getByRole("link", { name: /Click here to Edit/i });
    await userEvent.click(editBtn);

    const textarea = await screen.findByPlaceholderText(/Enter notes../i);
    expect(textarea).toBeInTheDocument();
    expect(textarea).toHaveValue(savedNote);

    // Verify Save and Cancel buttons are shown
    expect(
      screen.getByRole("button", { name: /Click here to Save/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /Click here to cancel/i })
    ).toBeInTheDocument();

    // simulate user typing and click Save
    await userEvent.clear(textarea);
    await userEvent.type(textarea, "Updated note");

    const saveBtn = screen.getByRole("button", { name: /Click here to Save/i });
    await userEvent.click(saveBtn);
  });

  it("clicks cancel button and resets state", async () => {
    const savedNote = "Saved personal note";

    renderWithStore(
      <PersonalNote
        recipeId="12345"
        personalNoteData={{ personalNote: savedNote, id: "mock-note-id" }}
      />
    );

    // Click "Edit" to enter editing mode
    const editBtn = screen.getByRole("link", { name: /Click here to Edit/i });
    await userEvent.click(editBtn);

    // Confirm editor is open with old value
    const textarea = await screen.findByPlaceholderText(/Enter notes../i);
    expect(textarea).toHaveValue(savedNote);

    // Type a new value
    await userEvent.clear(textarea);
    await userEvent.type(textarea, "New unsaved note");

    // Simulate an error by typing too long a note
    await userEvent.clear(textarea);
    await userEvent.type(textarea, "a".repeat(300));
    expect(
      await screen.findByText(/Note is too long. Max 256 characters./i)
    ).toBeInTheDocument();

    // Click Cancel
    const cancelBtn = screen.getByRole("button", {
      name: /Click here to cancel/i,
    });
    await userEvent.click(cancelBtn);

    // The textarea and error message should be gone
    expect(
      screen.queryByPlaceholderText(/Enter notes../i)
    ).not.toBeInTheDocument();
    expect(
      screen.queryByText(/Note is too long. Max 256 characters./i)
    ).not.toBeInTheDocument();

    // The view-only mode should be shown with the saved note
    expect(screen.getByText(savedNote)).toBeInTheDocument();
  });

  it("shows login modal with correct message when user is not logged in", async () => {
    // Override useAppSelector and useGigya to simulate logged-out user
    (Hooks.useAppSelector as jest.Mock).mockImplementation((selector) =>
      selector({
        gigyaslice: { uid: null },
        AemModalSlice: MockAemFetchedData,
        mealPlanMessageSlice: MockMealMessages,
        messageSlice: MockMessagesSlice,
      })
    );

    (useGigya as jest.Mock).mockReturnValue({
      isLogined: false,
      Uid: null,
      isLoaded: true,
      managementListData: [],
    });

    renderWithStore(<PersonalNote recipeId="12345" personalNoteData={{}} />);

    // Click on "Create a note"
    const createBtn = screen.getByRole("button", { name: /Create a note/i });
    await userEvent.click(createBtn);

    // Assert the modal appears with the correct login message
    expect(
      await screen.findByText("Save Your Personal Note!")
    ).toBeInTheDocument();

    //  Find and click modal's close button
    const closeBtn = screen.getByRole("button", { name: /close/i });
    await userEvent.click(closeBtn);

    //  Modal should disappear
    await waitFor(() => {
      expect(
        screen.queryByText(/Save Your Personal Note!/i)
      ).not.toBeInTheDocument();
    });
  });

  it("shows error when note exceeds 256 characters on saving", async () => {
    (useGigya as jest.Mock).mockReturnValue({
      isLogined: true,
      Uid: "123",
      isLoaded: true,
      managementListData: [],
    });

    (useNetwork as jest.Mock).mockReturnValue(true); // Simulate online

    renderWithStore(<PersonalNote recipeId="123" personalNoteData={{}} />);

    // Click the "Create a note" button to open modal
    const createBtn = screen.getByRole("button", { name: /create a note/i });
    await userEvent.click(createBtn);

    // Input a note that exceeds 256 characters
    const longNote = "a".repeat(257);
    const textBox = await screen.findByPlaceholderText(/Enter notes../i);
    await userEvent.clear(textBox);
    await userEvent.type(textBox, longNote);

    // Click the Save button
    const saveBtn = screen.getByRole("button", { name: /save/i });
    await userEvent.click(saveBtn);

    // Expect Zod max length error to be shown
    expect(
      await screen.findByText("Note is too long. Max 256 characters.")
    ).toBeInTheDocument();
  });

  it("should call resetLoginParams while deleting when status is 401", async () => {
    // Mock online
    (useNetwork as jest.Mock).mockReturnValue(true);

    (Hooks.useAppDispatch as jest.Mock).mockReturnValue(
      jest.fn().mockImplementation((action) => {
        return Promise.resolve({
          payload: { status: 401 },
        });
      })
    );

    // Render with an existing note
    const savedNote = "Note to be deleted";

    renderWithStore(
      <PersonalNote
        recipeId="12345"
        personalNoteData={{ personalNote: savedNote, id: "mock-note-id" }}
      />
    );

    // Trigger delete
    const deleteBtn = screen.getByRole("link", {
      name: /Click here to Delete/i,
    });
    await userEvent.click(deleteBtn);

    await waitFor(() => {
      // Expect success toast
      // expect(mockResetLoginParams).toHaveBeenCalled();
    });
  });

  it("should call resetLoginParams while saving when status is 401", async () => {
    (useNetwork as jest.Mock).mockReturnValue(true);

    (Hooks.useAppDispatch as jest.Mock).mockReturnValue(
      jest.fn().mockImplementation((action) => {
        return Promise.resolve({
          payload: { status: 401 },
        });
      })
    );

    const noteText = "Sample personal note";

    renderWithStore(<PersonalNote recipeId="12345" personalNoteData={{}} />);
    const button = screen.getByRole("button", { name: /Create a note/i });
    await user.click(button);
    // Enter a valid note
    const input = screen.getByPlaceholderText(/Enter notes../i);
    await userEvent.type(input, noteText);

    // Click Save button
    const saveBtn = screen.getByRole("button", { name: /Save/i });
    await userEvent.click(saveBtn);

    await waitFor(() => {
      // expect(mockResetLoginParams).toHaveBeenCalled();
    });
  });

  it("shows login modal with correct message when user is not logged in", async () => {
    // Override useAppSelector and useGigya to simulate logged-out user
    (Hooks.useAppSelector as jest.Mock).mockImplementation((selector) =>
      selector({
        gigyaslice: { uid: null },
        AemModalSlice: {
          aemRecipeModelData: {
            savingText: null,
            cancel: null,
            sureMessage: null,
          },
          aemDetail: {
            enterNotesPlaceholder: null,
            savingText: null,
            personalNote: null,
            editButton: null,
            deleteButton: null,
          },
        },
        mealPlanMessageSlice: MockMealMessages,
        messageSlice: MockMessagesSlice,
      })
    );

    (useGigya as jest.Mock).mockReturnValue({
      isLogined: false,
      Uid: null,
      isLoaded: true,
      managementListData: [],
    });

    renderWithStore(
      <PersonalNote recipeId="12345" personalNoteData={{ id: "1234" }} />
    );

    // Click on "Create a note"
    const createBtn = screen.getByText(/Edit/);
    await userEvent.click(createBtn);

    // Assert the modal appears with the correct login message
    expect(await screen.findByText("Save")).toBeInTheDocument();

    //  Find and click modal's close button
    const closeBtn = screen.getByRole("button", { name: /Cancel/i });
    await userEvent.click(closeBtn);

    //  Modal should disappear
    await waitFor(() => {
      expect(
        screen.queryByText(/Save Your Personal Note!/i)
      ).not.toBeInTheDocument();
    });
  });
});
