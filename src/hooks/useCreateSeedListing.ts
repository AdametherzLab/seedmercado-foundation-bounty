--- a/src/hooks/useCreateSeedListing.ts
+++ b/src/hooks/useCreateSeedListing.ts
@@ -1,5 +1,6 @@
 import { useState } from 'react';
 import { apiClient } from '../lib/apiClient';
+import type { CreateSeedDraft } from '../types/seed';
 
 export interface CreateSeedInput {
   title: string;
@@ -12,6 +13,7 @@ export interface CreateSeedError {
   action?: string;
   profileUrl?: string;
 }
+const DRAFT_STORAGE_KEY = 'seedmercado:create-seed-draft';
 
 export function useCreateSeedListing() {
   const [isSubmitting, setIsSubmitting] = useState(false);
@@ -21,6 +23,10 @@ export function useCreateSeedListing() {
     setIsSubmitting(true);
     setError(null);
 
+    // Persist draft before request so it survives redirects
+    if (typeof window !== 'undefined') {
+      sessionStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(input));
+    }
     try {
       const response = await apiClient.post('/seeds', input);
       if (typeof window !== 'undefined') {
@@ -34,6 +40,9 @@ export function useCreateSeedListing() {
         error: err as CreateSeedError,
       });
     } finally {
+      // Keep draft on error; only clear on success above
+      if (error && typeof window !== 'undefined') {
+        sessionStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(input));
+      }
       setIsSubmitting(false);
     }
   };
@@ -41,4 +50,12 @@ export function useCreateSeedListing() {
   return { submit, isSubmitting, error };
 }
 
+export function loadCreateSeedDraft(): CreateSeedDraft | null {
+  if (typeof window === 'undefined') return null;
+  const raw = sessionStorage.getItem(DRAFT_STORAGE_KEY);
+  if (!raw) return null;
+  try {
+    return JSON.parse(raw) as CreateSeedDraft;
+  } catch {
+    return null;
+  }
+}
