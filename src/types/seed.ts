--- a/src/types/seed.ts
+++ b/src/types/seed.ts
@@ -1,3 +1,8 @@
 export interface Seed {
   id: string;
   title: string;
 }
+
+export interface CreateSeedDraft {
+  title: string;
+  description?: string;
+  price?: number;
+}
