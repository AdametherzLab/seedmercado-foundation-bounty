--- a/src/pages/CreateSeedPage.tsx
+++ b/src/pages/CreateSeedPage.tsx
@@ -1,9 +1,12 @@
-import { useEffect, useState } from 'react';
+import { useEffect, useMemo, useState } from 'react';
 import { useNavigate } from 'react-router-dom';
+import { NotificationEmailRequiredModal } from '../components/NotificationEmailRequiredModal';
 import { SeedForm } from '../components/SeedForm';
-import { useCreateSeedListing } from '../hooks/useCreateSeedListing';
+import { loadCreateSeedDraft, useCreateSeedListing } from '../hooks/useCreateSeedListing';
+import type { CreateSeedDraft } from '../types/seed';
 
 export function CreateSeedPage() {
   const navigate = useNavigate();
   const { submit, isSubmitting, error } = useCreateSeedListing();
+  const [showEmailModal, setShowEmailModal] = useState(false);
+  const [emailProfileUrl, setEmailProfileUrl] = useState<string>('/profile');
+  const [draft, setDraft] = useState<CreateSeedDraft | null>(null);
+
+  useEffect(() => {
+    setDraft(loadCreateSeedDraft());
+  }, []);
+
+  const notificationEmailError = useMemo(
+    () =>
+      error?.error === 'NOTIFICATION_EMAIL_REQUIRED'
+        ? error
+        : null,
+    [error],
+  );
+
+  useEffect(() => {
+    if (notificationEmailError) {
+      setEmailProfileUrl(notificationEmailError.profileUrl ?? '/profile');
+      setShowEmailModal(true);
+    } else {
+      setShowEmailModal(false);
+    }
+  }, [notificationEmailError]);
 
   const handleSubmit = async (values: CreateSeedDraft) => {
     await submit(values);
@@ -18,6 +45,14 @@ export function CreateSeedPage() {
       <h1 className="mb-6 text-2xl font-bold text-gray-900">Create seed listing</h1>
       <SeedForm
         onSubmit={handleSubmit}
+        initialValues={draft}
         isSubmitting={isSubmitting}
       />
+      {showEmailModal && (
+        <NotificationEmailRequiredModal
+          profileUrl={emailProfileUrl}
+          onClose={() => setShowEmailModal(false)}
+        />
+      )}
     </div>
   );
 }
