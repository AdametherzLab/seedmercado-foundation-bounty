import React from 'react';

interface NotificationEmailModalProps {
  isOpen: boolean;
  onClose: () => void;
  profileUrl: string;
}

export const NotificationEmailModal: React.FC<NotificationEmailModalProps> = ({ isOpen, onClose, profileUrl }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-lg shadow-lg max-w-md w-full">
        <h2 className="text-xl font-bold mb-4">Notification Email Required</h2>
        <p className="mb-6">
          Add a notification email to your profile to create listings. We use it to notify you when buyers claim your seeds.
        </p>
        <div className="flex justify-end gap-4">
          <button
            onClick={onClose}
            className="px-4 py-2 text-gray-600 hover:text-gray-800"
          >
            Cancel
          </button>
          <a
            href={profileUrl}
            role="button"
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 text-center"
          >
            Set notification email
          </a>
        </div>
      </div>
    </div>
  );
};
