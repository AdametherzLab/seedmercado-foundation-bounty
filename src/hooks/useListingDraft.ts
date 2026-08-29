const DRAFT_KEY = 'seedmercado:listing-draft';

export interface ListingDraft {
  title?: string;
  description?: string;
  price?: string;
  quantity?: string;
  images?: string[];
  [key: string]: unknown;
}

export function saveListingDraft(draft: ListingDraft): void {
  try {
    sessionStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
  } catch {
    // Ignore storage errors (private mode, quota, etc.)
  }
}

export function loadListingDraft(): ListingDraft | null {
  try {
    const raw = sessionStorage.getItem(DRAFT_KEY);
    return raw ? (JSON.parse(raw) as ListingDraft) : null;
  } catch {
    return null;
  }
}

export function clearListingDraft(): void {
  try {
    sessionStorage.removeItem(DRAFT_KEY);
  } catch {
    // Ignore
  }
}
