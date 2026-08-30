--- /dev/null
+++ b/src/components/NotificationEmailRequiredModal.tsx
@@ -0,0 +1,58 @@
+import { useNavigate } from 'react-router-dom';
+
+interface NotificationEmailRequiredModalProps {
+  profileUrl: string;
+  onClose: () => void;
+}
+
+export function NotificationEmailRequiredModal({
+  profileUrl,
+  onClose,
+}: NotificationEmailRequiredModalProps) {
+  const navigate = useNavigate();
+
+  const handleSetEmail = () => {
+    onClose();
+    navigate(profileUrl);
+  };
+
+  return (
+    <div
+      role="dialog"
+      aria-modal="true"
+      aria-labelledby="notification-email-title"
+      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
+    >
+      <div className="w-full max-w-md rounded-lg bg-white p-6 shadow-xl">
+        <h2 id="notification-email-title" className="mb-3 text-lg font-semibold text-gray-900">
+          Notification email required
+        </h2>
+        <p className="mb-6 text-sm text-gray-700">
+          Add a notification email to your profile to create listings. We use it to notify you when buyers claim your seeds.
+        </p>
+        <div className="flex justify-end gap-3">
+          <button
+            type="button"
+            onClick={onClose}
+            className="rounded-md border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
+          >
+            Cancel
+          </button>
+          <button
+            type="button"
+            onClick={handleSetEmail}
+            className="rounded-md bg-emerald-600 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-700"
+          >
+            Set notification email
+          </button>
+        </div>
+      </div>
+    </div>
+  );
+}
