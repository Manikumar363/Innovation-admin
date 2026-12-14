import { API_BASE } from '../config/api';

const LOCAL_UPLOAD_PREFIXES = ['/uploads/', '/api/upload/protected/'] as const;

const isLocalPrefixPath = (value: string): boolean =>
  LOCAL_UPLOAD_PREFIXES.some((prefix) => value.startsWith(prefix)) ||
  value.startsWith('uploads/');

/**
 * Resolves a stored media path or URL to a browser-accessible URL.
 * - Relative local upload paths (/uploads/... or /api/upload/protected/...) are prefixed with API_BASE.
 * - External URLs (including legacy Antryk URLs and Unsplash URLs) and data/blob URIs are preserved untouched.
 */
export const resolveMediaUrl = (pathOrUrl?: string | null): string => {
  const raw = String(pathOrUrl || '').trim();
  if (!raw) return '';

  if (
    /^https?:\/\//i.test(raw) ||
    raw.startsWith('data:') ||
    raw.startsWith('blob:')
  ) {
    return raw;
  }

  if (raw.startsWith('/uploads/') || raw.startsWith('/api/upload/protected/')) {
    return `${API_BASE}${raw}`;
  }

  if (raw.startsWith('uploads/')) {
    return `${API_BASE}/${raw}`;
  }

  return raw;
};

/**
 * Normalizes a local upload URL back to a relative path (/uploads/...) before saving to the database.
 * External URLs (Antryk, Unsplash, etc.) are preserved untouched.
 */
export const normalizeMediaPathForSave = (pathOrUrl?: string | null): string => {
  const raw = String(pathOrUrl || '').trim();
  if (!raw) return '';

  if (isLocalPrefixPath(raw)) {
    return raw.startsWith('/') ? raw : `/${raw}`;
  }

  if (/^https?:\/\//i.test(raw)) {
    try {
      const parsed = new URL(raw);
      if (
        parsed.pathname.startsWith('/uploads/') ||
        parsed.pathname.startsWith('/api/upload/protected/')
      ) {
        return parsed.pathname;
      }
    } catch {
      return raw;
    }
  }

  return raw;
};

export const isLocalUploadPath = (pathOrUrl?: string | null): boolean => {
  const normalized = normalizeMediaPathForSave(pathOrUrl);
  return (
    normalized.startsWith('/uploads/') ||
    normalized.startsWith('/api/upload/protected/')
  );
};
