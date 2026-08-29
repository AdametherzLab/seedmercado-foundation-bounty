--- /dev/null
+++ b/src/__tests__/NotificationEmailRequiredModal.test.tsx
@@ -0,0 +1,62 @@
+import { render, screen, fireEvent } from '@testing-library/react';
+import { MemoryRouter } from 'react-router-dom';
+import { describe, it, expect, vi } from 'vitest';
+import { NotificationEmailRequiredModal } from '../components/NotificationEmailRequiredModal';
+
+const mockNavigate = vi.fn();
+vi.mock('react-router-dom', async () => {
+  const actual = await vi.importActual('react-router-dom');
+  return {
+    ...actual,
+    useNavigate: () => mockNavigate,
+  };
+});
+
+describe('NotificationEmailRequiredModal', () => {
+  const defaultProps = {
+    isOpen: true,
+    profileUrl: '/profile',
+    onClose: vi.fn(),
+  };
+
+  it('renders nothing when isOpen is false', () => {
+    render(
+      <MemoryRouter>
+        <NotificationEmailRequiredModal {...defaultProps} isOpen={false} />
+      </MemoryRouter>,
+    );
+    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
+  });
+
+  it('renders modal with correct copy when isOpen is true', () => {
+    render(
+      <MemoryRouter>
+        <NotificationEmailRequiredModal {...defaultProps} />
+      </MemoryRouter>,
+    );
+    expect(screen.getByRole('dialog')).toBeInTheDocument();
+    expect(
+      screen.getByText(/Add a notification email to your profile to create listings/i),
+    ).toBeInTheDocument();
+    expect(screen.getByText('Set notification email')).toBeInTheDocument();
+    expect(screen.getByText('Cancel')).toBeInTheDocument();
+  });
+
+  it('navigates to profileUrl when CTA is clicked', () => {
+    render(
+      <MemoryRouter>
+        <NotificationEmailRequiredModal {...defaultProps} profileUrl="/custom-profile" />
+      </MemoryRouter>,
+    );
+    fireEvent.click(screen.getByText('Set notification email'));
+    expect(mockNavigate).toHaveBeenCalledWith('/custom-profile');
+  });
+
+  it('calls onClose when Cancel is clicked', () => {
+    const onClose = vi.fn();
+    render(
+      <MemoryRouter>
+        <NotificationEmailRequiredModal {...defaultProps} onClose={onClose} />
+      </MemoryRouter>,
+    );
+    fireEvent.click(screen.getByText('Cancel'));
+    expect(onClose).toHaveBeenCalled();
+  });
+});
