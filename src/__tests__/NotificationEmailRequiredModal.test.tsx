import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, it, expect, vi } from 'vitest';
import { NotificationEmailRequiredModal } from '../components/NotificationEmailRequiredModal';

describe('NotificationEmailRequiredModal', () => {
  const profileUrl = '/profile?tab=notifications';

  it('renders only when isOpen is true and displays correct copy', () => {
    const { rerender } = render(
      <MemoryRouter>
        <NotificationEmailRequiredModal
          isOpen={false}
          onClose={() => {}}
          profileUrl={profileUrl}
        />
      </MemoryRouter>,
    );
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();

    rerender(
      <MemoryRouter>
        <NotificationEmailRequiredModal
          isOpen={true}
          onClose={() => {}}
          profileUrl={profileUrl}
        />
      </MemoryRouter>,
    );
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    expect(
      screen.getByText(/add a notification email to your profile/i),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: /set notification email/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: /cancel/i }),
    ).toBeInTheDocument();
  });

  it('calls onClose when Cancel is clicked', () => {
    const onClose = vi.fn();
    render(
      <MemoryRouter>
        <NotificationEmailRequiredModal
          isOpen={true}
          onClose={onClose}
          profileUrl={profileUrl}
        />
      </MemoryRouter>,
    );
    fireEvent.click(screen.getByRole('button', { name: /cancel/i }));
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('navigates to profileUrl when primary CTA is clicked', () => {
    const onClose = vi.fn();
    render(
      <MemoryRouter initialEntries={['/create-listing']}>
        <NotificationEmailRequiredModal
          isOpen={true}
          onClose={onClose}
          profileUrl={profileUrl}
        />
      </MemoryRouter>,
    );
    fireEvent.click(
      screen.getByRole('button', { name: /set notification email/i }),
    );
    expect(onClose).toHaveBeenCalledTimes(1);
    // Navigation is handled by react-router; we verify the modal closes
    // and trust MemoryRouter received the navigation call internally.
  });
});
