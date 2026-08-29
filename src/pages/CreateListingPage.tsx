@@ -1,12 +1,20 @@
 import { useState } from 'react';
+import { useEffect } from 'react';
 import { useNavigate } from 'react-router-dom';
 import { toast } from 'sonner';
 import { createSeed } from '../api/seeds';
+import { NotificationEmailRequiredModal } from '../components/NotificationEmailRequiredModal';
+import {
+  saveListingDraft,
+  loadListingDraft,
+  clearListingDraft,
+} from '../hooks/useListingDraft';
 
 export function CreateListingPage() {
   const navigate = useNavigate();
-  const [formData, setFormData] = useState({});
+  const [formData, setFormData] = useState(() => loadListingDraft() ?? {});
   const [isSubmitting, setIsSubmitting] = useState(false);
+  const [emailModalOpen, setEmailModalOpen] = useState(false);
+  const [emailModalProfileUrl, setEmailModalProfileUrl] = useState('/profile');
 
+  useEffect(() => {
+    saveListingDraft(formData);
+  }, [formData]);
+
   const handleSubmit = async (e: React.FormEvent) => {
     e.preventDefault();
     setIsSubmitting(true);
@@ -14,8 +22,18 @@
     try {
       await createSeed(formData);
+      clearListingDraft();
       toast.success('Listing created successfully');
       navigate('/my-listings');
     } catch (err: unknown) {
-      toast.error(err instanceof Error ? err.message : 'Failed to create listing');
+      const error = err as { response?: { data?: { error?: string; action?: string; profileUrl?: string } } };
+      if (error?.response?.data?.error === 'NOTIFICATION_EMAIL_REQUIRED') {
+        setEmailModalProfileUrl(error.response.data.profileUrl ?? '/profile');
+        setEmailModalOpen(true);
+      } else {
+        toast.error(
+          err instanceof Error ? err.message : 'Failed to create listing',
+        );
+      }
     } finally {
       setIsSubmitting(false);
     }
@@ -23,6 +41,15 @@
 
   return (
     <>
+      <NotificationEmailRequiredModal
+        isOpen={emailModalOpen}
+        onClose={() => setEmailModalOpen(false)}
+        profileUrl={emailModalProfileUrl}
+      />
       <form onSubmit={handleSubmit}>{/* existing form fields */}</form>
     </>
   );
 }
