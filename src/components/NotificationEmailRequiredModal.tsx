import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

interface NotificationEmailRequiredModalProps {
  isOpen: boolean;
  onClose: () => void;
  profileUrl: string;
}

export function NotificationEmailRequiredModal({
  isOpen,
  onClose,
  profileUrl,
}: NotificationEmailRequiredModalProps) {
  const navigate = useNavigate();

  useEffect(() => {
    if (!isOpen) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleEsc);
    return () => document.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSetEmail = () => {
    navigate(profileUrl);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="notification-email-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-lg bg-white p-6 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <h2
          id="notification-email-modal-title"
          className="mb-3 text-lg font-semibold text-gray-900"
        >
          Notification email required
        </h2>
        <p className="mb-6 text-sm text-gray-700">
          Add a notification email to your profile to create listings. We use it
          to notify you when buyers claim your seeds.
        </p>
        <div className="flex justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="rounded-md border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleSetEmail}
            className="rounded-md bg-emerald-600 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-700"
          >
            Set notification email
          </button>
        </div>
      </div>
    </div>
  );
}
