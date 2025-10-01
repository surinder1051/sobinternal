import { useState } from "react";

interface CloseableTagProps {
  label: string;
  onClose?: (label: string) => void;
}

const CloseableTag = ({ label, onClose }: CloseableTagProps) => {
  const [visible, setVisible] = useState(true);
  const maxLength = 12;

  const handleClose = () => {
    setVisible(false);
    onClose?.(label);
  };

  const truncatedLabel = label.length > maxLength ? `${label.slice(0, maxLength)}...` : label;

  if (!visible) return null;

  return (
    <div className="flex gap-1 !items-center bg-gray-200 text-gray-800 px-2 py-1 rounded max-w-[150px]">
      <span className="truncate text-body" title={label}>
        {truncatedLabel}
      </span>
      <button
        onClick={handleClose}
        className="h-auto flex items-center"
        aria-label={`Remove ${label}`}
      >
        <span className="icon-close text-body px-[5px]"></span>
      </button>
    </div>
  );
};

export default CloseableTag;
