import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { CreateListing } from '../CreateListing';

global.fetch = jest.fn();

describe('CreateListing', () => {
  beforeEach(() => {
    (fetch as jest.Mock).mockClear();
    sessionStorage.clear();
  });

  it('shows modal on NOTIFICATION_EMAIL_REQUIRED error', async () => {
    (fetch as jest.Mock).mockResolvedValueOnce({
      ok: false,
      status: 400,
      json: async () => ({
        error: 'NOTIFICATION_EMAIL_REQUIRED',
        action: 'set_notification_email',
        profileUrl: '/profile'
      })
    });

    render(<CreateListing />);
    
    fireEvent.click(screen.getByText('Create Listing'));

    await waitFor(() => {
      expect(screen.getByText(/Add a notification email to your profile/i)).toBeInTheDocument();
    });

    const cta = screen.getByText('Set notification email');
    expect(cta).toHaveAttribute('href', '/profile');
  });
});
