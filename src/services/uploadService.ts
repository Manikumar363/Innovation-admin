import { API_BASE } from '../config/api';
import { getAuthToken } from '../lib/api';
import { normalizeMediaPathForSave } from '../lib/mediaUrl';

export interface UploadResponse {
  success: boolean;
  files: Array<{
    key: string;
    path?: string;
    url: string;
    mimeType?: string;
    size?: number;
    optimized?: boolean;
    originalSize?: number;
    width?: number;
    height?: number;
  }>;
  url?: string;
  path?: string;
  replacedPrevious?: boolean;
  message?: string;
}

const MAX_IMAGE_CLIENT_UPLOAD_SIZE = 10 * 1024 * 1024;
const MAX_PDF_CLIENT_UPLOAD_SIZE = 80 * 1024 * 1024;

const isPdfClientFile = (file: File): boolean =>
  file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf');

const validateClientFileSize = (file: File): void => {
  const isPdf = isPdfClientFile(file);
  const maxBytes = isPdf ? MAX_PDF_CLIENT_UPLOAD_SIZE : MAX_IMAGE_CLIENT_UPLOAD_SIZE;
  const maxMb = isPdf ? 80 : 10;
  if (file.size > maxBytes) {
    throw new Error(
      `File "${file.name}" exceeds the ${maxMb}MB limit${isPdf ? ' for PDFs' : ''}`
    );
  }
};

const extractRelativePathFromUploadResponse = (data: UploadResponse): string => {
  const rawPath = data.files?.[0]?.path || data.files?.[0]?.url || data.path || data.url || '';
  return normalizeMediaPathForSave(rawPath);
};

export const uploadService = {
  /**
   * Upload a single image or public document file via the backend Multer disk upload API.
   * Returns a relative server path (e.g. /uploads/<module>/<filename>).
   */
  async uploadFile(
    file: File,
    folder: string = 'cms-uploads',
    previousUrl?: string
  ): Promise<string> {
    if (!file) {
      throw new Error('Please select a file to upload');
    }

    validateClientFileSize(file);

    const formData = new FormData();
    formData.append('folder', folder);
    if (previousUrl) {
      formData.append('previousUrl', normalizeMediaPathForSave(previousUrl));
    }
    formData.append('file', file);

    const qs = new URLSearchParams({ folder });
    if (previousUrl) {
      qs.append('previousUrl', normalizeMediaPathForSave(previousUrl));
    }

    const res = await fetch(`${API_BASE}/api/upload/public?${qs.toString()}`, {
      method: 'POST',
      body: formData,
    });

    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.message || `Upload failed with status ${res.status}`);
    }

    const data: UploadResponse = await res.json();
    const storedPath = extractRelativePathFromUploadResponse(data);
    if (!data.success || !storedPath) {
      throw new Error(data.message || 'Upload did not return a valid file path');
    }

    return storedPath;
  },

  /**
   * Upload a single image file via the backend upload API.
   */
  async uploadImage(
    file: File,
    folder: string = 'cms-uploads',
    previousUrl?: string
  ): Promise<string> {
    return this.uploadFile(file, folder, previousUrl);
  },

  /**
   * Upload a single PDF document via the backend upload API.
   */
  async uploadPdf(
    file: File,
    folder: string = 'certificates/pdfs',
    previousUrl?: string
  ): Promise<string> {
    if (!file) {
      throw new Error('Please select a PDF file to upload');
    }
    if (!isPdfClientFile(file)) {
      throw new Error('Please upload a valid PDF (.pdf) file');
    }
    return this.uploadFile(file, folder, previousUrl);
  },

  /**
   * Upload multiple files to a module-specific folder.
   */
  async uploadMultiple(files: File[], folder: string = 'cms-uploads'): Promise<string[]> {
    if (!files || files.length === 0) {
      throw new Error('Please select at least one file to upload');
    }

    for (const file of files) {
      validateClientFileSize(file);
    }

    const formData = new FormData();
    formData.append('folder', folder);
    files.forEach((f) => formData.append('files', f));

    const qs = new URLSearchParams({ folder });
    const res = await fetch(`${API_BASE}/api/upload/file?${qs.toString()}`, {
      method: 'POST',
      body: formData,
    });

    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.message || `Upload failed with status ${res.status}`);
    }

    const data: UploadResponse = await res.json();
    if (!data.success || !data.files) {
      throw new Error(data.message || 'Upload did not return valid file paths');
    }

    return data.files
      .map((f) => normalizeMediaPathForSave(f.path || f.url))
      .filter(Boolean);
  },

  /**
   * Upload a confidential document into protected backend storage (requires authenticated JWT).
   */
  async uploadProtectedFile(
    file: File,
    folder: string = 'confidential',
    previousUrl?: string
  ): Promise<string> {
    if (!file) {
      throw new Error('Please select a file to upload');
    }
    validateClientFileSize(file);

    const token = getAuthToken();
    const formData = new FormData();
    formData.append('folder', folder);
    if (previousUrl) {
      formData.append('previousUrl', normalizeMediaPathForSave(previousUrl));
    }
    formData.append('file', file);

    const qs = new URLSearchParams({ folder });
    const res = await fetch(`${API_BASE}/api/upload/protected?${qs.toString()}`, {
      method: 'POST',
      headers: token ? { Authorization: `Bearer ${token}` } : undefined,
      body: formData,
    });

    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.message || `Protected upload failed with status ${res.status}`);
    }

    const data: UploadResponse = await res.json();
    const storedPath = extractRelativePathFromUploadResponse(data);
    if (!data.success || !storedPath) {
      throw new Error(data.message || 'Protected upload did not return a valid file path');
    }
    return storedPath;
  },

  /**
   * Deletes a locally uploaded file from backend disk storage.
   * External URLs (such as legacy Antryk URLs) are safely ignored by the backend.
   */
  async deleteFile(pathOrUrl: string): Promise<{ deleted: boolean; external?: boolean }> {
    const clean = normalizeMediaPathForSave(pathOrUrl);
    if (!clean) {
      return { deleted: false };
    }

    const res = await fetch(`${API_BASE}/api/upload/file`, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ path: clean, url: clean }),
    });

    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.message || `Failed to delete file (status ${res.status})`);
    }

    return res.json();
  },
};
