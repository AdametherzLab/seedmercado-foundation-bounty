import React, { useState, useEffect } from 'react';
import { NotificationEmailModal } from './NotificationEmailModal';

const DRAFT_KEY = 'listing_draft';

export const CreateListing = () => {
  const [formData, setFormData] = useState(() => {
    const saved = sessionStorage.getItem(DRAFT_KEY);
    return saved ? JSON.parse(saved) : { title: '', description: '' };
  });
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [profileUrl, setProfileUrl] = useState('/profile');

  useEffect(() => {
    sessionStorage.setItem(DRAFT_KEY, JSON.stringify(formData));
  }, [formData]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/seeds', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (!res.ok) {
        if (data.error === 'NOTIFICATION_EMAIL_REQUIRED') {
          setProfileUrl(data.profileUrl || '/profile');
          setIsModalOpen(true);
          return;
        }
        throw new Error(data.error || 'Failed to create listing');
      }
      sessionStorage.removeItem(DRAFT_KEY);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <>
      <form onSubmit={handleSubmit}>
        <input
          placeholder="Title"
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
        />
        <button type="submit">Create Listing</button>
      </form>
      <NotificationEmailModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        profileUrl={profileUrl}
      />
    </>
  );
};
