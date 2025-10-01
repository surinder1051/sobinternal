import { Box } from "@dxp-feed/ui/Box";
import { Button } from "@dxp-feed/ui/Button";
import {
  Dialog,
  DialogBody,
  DialogHeader,
} from "@dxp-feed/ui/Dialog";

interface VideoModalProps {
  isModalOpen: boolean;
  closeModal: () => void;
  label?: string;
  videoUrl?: string;
}

const VideoModal = ({
  isModalOpen,
  label, 
  closeModal,
  videoUrl,
}: VideoModalProps) => {
  return (
    <Dialog
      isOpen={isModalOpen}
      onClose={closeModal}
      className="max-w-[90%] md:max-w-[960px] py-4 px-6 outline-none"
    >
      <DialogHeader className="flex justify-end">
        <Button
          className="text-gray-500 font-bold text-lg"
          onClick={closeModal}
          aria-label="Close modal"
          variant="icon"
          size="none"
        >
          <span className="demo-icon icon-close text-brandBlack text-[14px]"></span>
        </Button>
      </DialogHeader>
      <DialogBody className="py-4 text-center">
        {videoUrl && (
          <Box as="div" className="w-full h-64 md:h-96">
              <iframe
                className="w-full h-full rounded-lg"
                src={videoUrl.replace("youtu.be/", "www.youtube.com/embed/")}
                title="Video Player"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen 
              ></iframe>
          </Box>
        )}
      </DialogBody>
    </Dialog>
  );
};

export default VideoModal;