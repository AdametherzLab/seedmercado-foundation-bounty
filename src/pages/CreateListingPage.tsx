--- a/src/pages/CreateListingPage.tsx
+++ b/src/pages/CreateListingPage.tsx
@@ -1,7 +1,9 @@
 import { useState, useEffect } from 'react';
+import { NotificationEmailRequiredModal } from '../components/NotificationEmailRequiredModal';
 
 const DRAFT_KEY = 'seedmercado_listing_draft';
 
+interface ApiError {
+  error?: string;
+  action?: string;
+  profileUrl?: string;
+}
+
 export function CreateListingPage() {
   const [formData, setFormData] = useState(() => {
     const saved = sessionStorage.getItem(DRAFT_KEY);
@@ -9,6 +11,8 @@ export function CreateListingPage() {
   });
   const [isSubmitting, setIsSubmitting] = useState(false);
   const [error, setError] = useState<string | null>(null);
+  const [emailModalOpen, setEmailModalOpen] = useState(false);
+  const [profileUrl, setProfileUrl] = useState('/profile');
 
   useEffect(() => {
     sessionStorage.setItem(DRAFT_KEY, JSON.stringify(formData));
@@ -24,7 +28,18 @@ export function CreateListingPage() {
       const data = await response.json();
       if (!response.ok) {
-        setError(data.message || 'Failed to create listing');
+        if (data.error === 'NOTIFICATION_EMAIL_REQUIRED') {
+          setProfileUrl(data.profileUrl || '/profile');
+          setEmailModalOpen(true);
+          // Do NOT clear form; draft persists in sessionStorage
+        } else {
+          setError(data.message || 'Failed to create listing');
+        }
         return;
       }
       sessionStorage.removeItem(DRAFT_KEY);
@@ -42,6 +57,13 @@ export function CreateListingPage() {
     </form>
+    <NotificationEmailRequiredModal
+      isOpen={emailModalOpen}
+      profileUrl={profileUrl}
+      onClose={() => setEmailModalOpen(false)}
+    />
   );
 }
