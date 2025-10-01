import React from "react";
import { z } from "zod";
import Link from "@/components/Link";
import {
  Box,
  Button,
  Dialog,
  DialogBody,
  DialogFooter,
  DialogHeader,
  Separator,
  Text,
} from "@dxp-feed/ui";
import PersonalNoteLoginModal from "../UI/Modals/PersonalNoteLoginModal";
import {
  mealPlanDefautMessage,
  recipeDetailData,
  recipeModalData,
} from "@/utils/aemDefaultData";
import useNetwork from "../common/commonRecipeFunctions/useNetwork";
import { useGigyaToken } from "../common/commonRecipeFunctions/getGigyaToken";
import {
  createRecipePersonalNoteAction,
  deleteRecipePersonalNoteAction,
  updateRecipePersonalNoteAction,
} from "@/utils/redux/recipes/personalNoteSlice/actions";
import {
  useAppDispatch,
  useAppSelector,
  useState,
} from "@/utils/hooks/reactUseCustomHooks";
import { setToastMessage } from "@/utils/redux/recipes/toastMessageSlice";
import { useGigyaAccountInfo } from "@/helpers/gigyaCentralSsoHook";

interface PersonalNoteProps {
  recipeId: string;
  personalNoteData: any;
}

const PersonalNote: React.FC<PersonalNoteProps> = ({
  recipeId,
  personalNoteData,
}) => {
  const gigyaToken = useGigyaAccountInfo();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const isOnline = useNetwork();
  const dispatch = useAppDispatch();
  const { messages: MESSAGE } = useAppSelector((state) => state.messageSlice);
  const { uid: Uid } = useAppSelector((state) => state.gigyaslice);
  const { resetLoginParams } = useGigyaToken();
  const { aemDetail: aemData, aemRecipeModelData: aemModalData } =
    useAppSelector((state) => state.AemModalSlice);
  const [note, setNote] = useState("");
  const [error, setError] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [savedNote, setSavedNote] = useState(
    personalNoteData?.personalNote ?? ""
  );
  const [noteId, setNoteId] = useState(personalNoteData?.id ?? "");
  const [editing, setEditing] = useState(false);
  const [isPersonalNoteLoginModalOpen, setIsPersonalNoteLoginModalOpen] =
    useState(false);
  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const value = e.target.value;
    setNote(value);
    setEditing(true);

    if (value?.length > 256) {
      setError(
        MESSAGE?.ERROR_MESSAGE?.PERSONAL_NOTE_TOO_LONG ??
          mealPlanDefautMessage[0]?.personalNoteTooLong
      );
    } else {
      setError(""); // clear error if back under the limit
    }
  };

  const noteSchema = z
    .string()
    .max(
      256,
      MESSAGE?.ERROR_MESSAGE?.PERSONAL_NOTE_TOO_LONG ??
        mealPlanDefautMessage[0]?.personalNoteTooLong
    );

  const savePersonalNote = async () => {
    // Validate note

    if (!isOnline) {
      setError(
        `${MESSAGE?.ERROR_MESSAGE?.OFFLINE_ERROR ?? mealPlanDefautMessage[0]?.offlineError}`
      );
      return;
    }
    const validation = noteSchema.safeParse(note);
    if (!validation.success) {
      setError(validation.error.errors[0].message);
      return;
    }
    try {
      setSaving(true);
      setError("");

      if (Uid) {
        const { idToken: token } = await gigyaToken();
        let result;
        let noteValue = "";
        if (noteId) {
          result = await dispatch(
            updateRecipePersonalNoteAction({
              token,
              id: noteId,
              note,
            })
          );
          noteValue = result?.payload?.data?.personal_note;
        } else {
          result = await dispatch(
            createRecipePersonalNoteAction({
              token,
              note,
              recipe_id: recipeId,
            })
          );
          const personalNote = result?.payload?.data?.PersonalNote;
          noteValue = personalNote?.personal_note;
          setNoteId(personalNote?.id);
        }
        setSavedNote(noteValue);
        if (result?.payload?.status == 401) {
          resetLoginParams();
          return;
        }
        if (result.payload?.message) {
          dispatch(
            setToastMessage({
              message: `${MESSAGE?.PERSONAL_NOTE_SAVED ?? mealPlanDefautMessage[0]?.personalNoteSaved}`,
              status: "other",
              color: "success",
            })
          );

          // Update local states after save
          setSavedNote(note); // Save current note
          setIsOpen(false); // Close editor
          setEditing(false); // Exit edit mode
        } else {
          dispatch(
            setToastMessage({
              message: `${MESSAGE?.ERROR_MESSAGE?.PERSONAL_NOTE_NOT_SAVED ?? mealPlanDefautMessage[0]?.personalNoteNotSaved}`,
              status: "other",
              color: "error",
            })
          );
        }
      }
    } catch (err) {
      console.error("Failed to save note. Please try again.", err);
      dispatch(
        setToastMessage({
          message: `${MESSAGE?.ERROR_MESSAGE?.SERVER_ERROR ?? mealPlanDefautMessage[0]?.serverError}`,
          status: "other",
          color: "error",
        })
      );
    } finally {
      setSaving(false);
    }
  };
  /** Close Personal Note Login Modal */
  const closePersonalNoteLoginModal = () =>
    setIsPersonalNoteLoginModalOpen(false);

  const deletePersonalNote = async () => {
    if (!isOnline) {
      dispatch(
        setToastMessage({
          message: `${MESSAGE?.ERROR_MESSAGE?.OFFLINE_ERROR ?? mealPlanDefautMessage[0]?.offlineError}`,
          status: "other",
          color: "error",
        })
      );
      return;
    }
    try {
      if (!noteId) return;
      setSaving(true); // optional loading state
      setError("");

      if (Uid) {
        const { idToken: token } = await gigyaToken();
        const result = await dispatch(
          deleteRecipePersonalNoteAction({ token, id: noteId })
        );
        if (result?.payload?.status == 401) {
          resetLoginParams();
          return;
        }
        if (result.payload?.message) {
          dispatch(
            setToastMessage({
              message: `${MESSAGE?.PERSONAL_NOTE_DELETED ?? mealPlanDefautMessage[0]?.personalNoteDeleted}`,
              status: "other",
              color: "success",
            })
          );
          setNoteId(""); //Clear local note id state
          setNote(""); // Clear local note state
          setSavedNote(""); // Optional: clear saved version
          setIsOpen(false); // Close editor
          setEditing(false); // Exit edit mode
        } else {
          dispatch(
            setToastMessage({
              message: `${MESSAGE?.ERROR_MESSAGE?.PERSONAL_NOTE_NOT_DELETED ?? mealPlanDefautMessage[0]?.personalNoteNotDeleted}`,
              status: "other",
              color: "error",
            })
          );
        }
      }
    } catch (err) {
      console.error("Failed to delete note:", err);
      dispatch(
        setToastMessage({
          message: `${MESSAGE?.ERROR_MESSAGE?.SERVER_ERROR ?? mealPlanDefautMessage[0]?.serverError}`,
          status: "other",
          color: "error",
        })
      );
    } finally {
      setSaving(false);
      setIsModalOpen(false);
    }
  };

  const openModal = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setIsModalOpen(true);
  };
  const closeModal = () => {
    setIsModalOpen(false);
    setIsOpen(false); // Close editor
    setEditing(false); // Exit edit mode
  };

  return (
    <>
      <Box className="flex flex-col gap-2">
        <Text as="p" className="block text-black font-bold">
          {aemData?.personalNote ?? recipeDetailData[0]?.personalNote}
        </Text>
        {!isOpen && !noteId && (
          <Button
            variant="icon"
            size="none"
            className="gap-2 flex text-brandSecondary text-[14px] font-bold h-[40px] mt-1 md:mt-0 !rounded-[4px] group w-full md:w-auto justify-start"
            aria-label="Create a note"
            onClick={() => {
              if (!Uid) {
                setIsPersonalNoteLoginModalOpen(true);
              } else {
                setIsOpen(true);
              }
            }}
          >
            <Text
              as="span"
              className="demo-icon icon-plus text-[14px] w-6 h-6 text-brandSecondary   flex items-center justify-center"
            ></Text>
            <Text
              as="span"
              id="create_new_recipeList"
              className="relative after:absolute after:left-0 after:bottom-[4px] after:w-full after:h-[1px] after:bg-brandSecondary"
            >
              {aemData?.createANoteText ?? recipeDetailData[0]?.createANoteText}
            </Text>
          </Button>
        )}
      </Box>
      {/* this section will open */}
      <Box as="div">
        {isOpen && (
          <>
            <textarea
              id="message"
              placeholder={
                aemData?.enterNotesPlaceholder ??
                recipeDetailData[0]?.enterNotesPlaceholder
              }
              value={note}
              onChange={handleChange}
              rows={3}
              className={`min-h-[159px] resize-none w-full border border-neutral200 placeholder:text-base placeholder:text-black rounded-md px-3 py-2 !font-normal mt-2`}
            ></textarea>
            <Text as="p" className="text-[12px]">
              {note?.length}/256
            </Text>

            {error && (
              <Text className="text-red-500 text-[12px] pt-[2px] text-red300 min-w-[100px] 3xs:min-w-[120px] 2xs:min-w-[170px] max-w-[100px]  3xs:max-w-[120px] 2xs:max-w-[170px]">
                {error}
              </Text>
            )}

            <Box className="flex gap-3 items-center pt-4">
              <Button
                className="px-[22px] py-[8px] text-[14px] h-10 w-[83px]"
                aria-label="Click here to Save"
                onClick={savePersonalNote}
                disabled={saving || note?.length < 1 || error?.length > 0}
              >
                {saving
                  ? (aemModalData?.savingText ??
                    recipeDetailData[0]?.savingText)
                  : (aemModalData?.save ?? recipeModalData[0]?.save)}
              </Button>
              <Button
                variant="icon"
                size="none"
                className="text-body text-brandSecondary font-bold underline px-3 text-[14px] h-10 w-[75px]"
                aria-label="Click here to cancel"
                onClick={() => {
                  setEditing(false);
                  setNote(savedNote);
                  setIsOpen(false);
                  setError("");
                }}
              >
                {aemModalData?.cancel ?? recipeModalData[0]?.cancel}
              </Button>
            </Box>
          </>
        )}

        {!editing && noteId && (
          <>
            <Text as="p" className="py-2">
              <span className="whitespace-pre-wrap break-words text-[14px]">
                {savedNote}
              </span>
            </Text>

            <Box className="flex gap-3 items-center">
              <Link
                href="#"
                className="text-body text-brandSecondary font-bold underline mx-3 h-10 flex items-center"
                aria-label="Click here to Edit"
                onClick={(e) => {
                  e.preventDefault();
                  setEditing(true);
                  setIsOpen(true);
                  setNote(savedNote); // populate textarea with current saved note
                }}
              >
                {aemData?.editButton ?? recipeDetailData[0]?.editButton}
              </Link>
              <Link
                href="#"
                className={`text-body font-bold underline mx-3 h-10 flex items-center text-brandSecondary`}
                aria-label="Click here to Delete"
                onClick={openModal}
              >
                {aemData?.deleteButton ?? recipeDetailData[0]?.deleteButton}
              </Link>
              {/* Confirm Model */}
              <Dialog
                isOpen={isModalOpen}
                onClose={closeModal}
                className="max-w-[90%] md:max-w-[432px] p-0 "
              >
                <DialogHeader className=" p-4 gap-4">
                  <Text as="h2" className="font-bold max-w-[200px]">
                    {MESSAGE?.PERSONAL_NOTE_DELETE_CONFIRM ||
                      recipeDetailData[0]?.deletePersonalNote}
                  </Text>
                  <Button
                    className="text-brandSecondary font-bold text-lg rounded-none"
                    onClick={closeModal}
                    aria-label="Close modal"
                    variant="icon"
                    size="none"
                  >
                    <Text
                      as="span"
                      className="demo-icon icon-close text-brandBlack text-[14px] "
                    ></Text>
                  </Button>
                </DialogHeader>
                <DialogFooter className=" p-4">
                  <Box as="div" className="flex w-full justify-end gap-2">
                    <Button
                      variant="primary"
                      className="border-0 bg-transparent text-[#003D2A] underline decoration-solid [&:hover]:border-0 [&:hover]:bg-transparent text-[14px] font-bold "
                      onClick={closeModal}
                      aria-label="Close modal"
                    >
                      {aemModalData?.cancel ?? recipeDetailData[0]?.cancel}
                      {/* Cancel */}
                    </Button>
                    <Box as="div" className="flex ">
                      <Button
                        variant="primary"
                        className="text-[14px] font-normal px-[22px] font-normal"
                        aria-label={
                          aemModalData?.sureMessage ??
                          recipeModalData[0]?.sureMessage
                        }
                        onClick={async (e) => {
                          if (saving) return;
                          await deletePersonalNote();
                        }}
                        disabled={saving}
                      >
                        {aemModalData?.sureMessage ??
                          recipeDetailData[0]?.sureMessage}
                      </Button>
                    </Box>
                  </Box>
                </DialogFooter>
              </Dialog>
            </Box>
          </>
        )}
      </Box>

      {!Uid && (
        <PersonalNoteLoginModal
          isModalOpen={isPersonalNoteLoginModalOpen}
          closeModal={closePersonalNoteLoginModal}
          label={
            MESSAGE?.LOGIN_MESSAGE ?? mealPlanDefautMessage[0]?.loginMessage
          }
        />
      )}
    </>
  );
};

export default React.memo(PersonalNote);
