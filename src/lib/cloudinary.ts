export type MediaResourceType = 'image' | 'video';

export interface UploadResult {
  url: string;
  publicId?: string;
  sizeMB: number;
  mode: 'cloudinary' | 'local-preview';
}

export interface CloudinaryUploadOptions {
  folder?: string;
  resourceType?: MediaResourceType;
  onProgress?: (percent: number) => void;
}

const DUMMY_CLOUD_VALUES = new Set([
  '',
  'your-cloud-name',
  'your-unsigned-upload-preset',
  'YOUR_CLOUDINARY_CLOUD_NAME',
  'YOUR_CLOUDINARY_UPLOAD_PRESET',
]);

export const CLOUDINARY_CONFIG = {
  cloudName: (import.meta.env.VITE_CLOUDINARY_CLOUD_NAME ?? '').trim(),
  uploadPreset: (import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET ?? '').trim(),
};

export const isCloudinaryConfigured: boolean =
  Boolean(CLOUDINARY_CONFIG.cloudName) &&
  Boolean(CLOUDINARY_CONFIG.uploadPreset) &&
  !DUMMY_CLOUD_VALUES.has(CLOUDINARY_CONFIG.cloudName) &&
  !DUMMY_CLOUD_VALUES.has(CLOUDINARY_CONFIG.uploadPreset);

/**
 * Adds Cloudinary delivery optimization (`f_auto,q_auto`) to Cloudinary image URLs.
 * Leaves local `/images/...`, blob, data, and non-Cloudinary URLs untouched.
 */
export function optimizeCloudinaryUrl(url: string, width = 1600): string {
  if (!url || !url.includes('res.cloudinary.com') || !url.includes('/image/upload/')) {
    return url;
  }
  if (url.includes('/f_auto')) return url;
  return url.replace('/image/upload/', `/image/upload/f_auto,q_auto,w_${width}/`);
}

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error('Failed to read local file.'));
    reader.readAsDataURL(file);
  });
}

/**
 * Compresses local preview images down to max 1280px WebP/JPEG data URLs
 * so local preview mode stays snappy before Cloudinary is connected.
 */
async function compressLocalPreviewImage(file: File, maxEdge = 1280): Promise<string> {
  if (file.type === 'image/svg+xml') {
    return readFileAsDataUrl(file);
  }
  return new Promise((resolve) => {
    const objectUrl = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(objectUrl);
      const scale = Math.min(1, maxEdge / Math.max(img.width, img.height));
      const canvas = document.createElement('canvas');
      canvas.width = Math.max(1, Math.round(img.width * scale));
      canvas.height = Math.max(1, Math.round(img.height * scale));
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        readFileAsDataUrl(file).then(resolve);
        return;
      }
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      const mime = file.type === 'image/png' ? 'image/png' : 'image/webp';
      resolve(canvas.toDataURL(mime, 0.8));
    };
    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      readFileAsDataUrl(file).then(resolve);
    };
    img.src = objectUrl;
  });
}

/**
 * Uploads an image or video directly to Cloudinary using an unsigned upload preset.
 * Falls back cleanly to a local preview URL when Cloudinary env vars are not set yet.
 */
export async function uploadMediaFile(
  file: File,
  options: CloudinaryUploadOptions = {}
): Promise<UploadResult> {
  const { folder = 'jiru-photography', resourceType = 'image', onProgress } = options;
  const sizeMB = Number((file.size / (1024 * 1024)).toFixed(2));

  // Dummy / Local Preview mode when Cloudinary keys aren't configured yet
  if (!isCloudinaryConfigured) {
    onProgress?.(40);
    if (resourceType === 'video') {
      const url = URL.createObjectURL(file);
      onProgress?.(100);
      return { url, sizeMB, mode: 'local-preview' };
    }
    const url = await compressLocalPreviewImage(file);
    onProgress?.(100);
    return { url, sizeMB, mode: 'local-preview' };
  }

  // Real Cloudinary Unsigned Upload with progress reporting
  const endpoint = `https://api.cloudinary.com/v1_1/${encodeURIComponent(
    CLOUDINARY_CONFIG.cloudName
  )}/${resourceType}/upload`;

  const formData = new FormData();
  formData.append('file', file);
  formData.append('upload_preset', CLOUDINARY_CONFIG.uploadPreset);
  formData.append('folder', folder);

  return new Promise<UploadResult>((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open('POST', endpoint, true);

    xhr.upload.onprogress = (event) => {
      if (event.lengthComputable && onProgress) {
        onProgress(Math.round((event.loaded / event.total) * 100));
      }
    };

    xhr.onload = () => {
      if (xhr.status >= 200 && xhr.status < 300) {
        try {
          const res = JSON.parse(xhr.responseText) as {
            secure_url?: string;
            public_id?: string;
            bytes?: number;
          };
          if (!res.secure_url) {
            reject(new Error('Cloudinary response did not include secure_url.'));
            return;
          }
          const finalUrl =
            resourceType === 'image'
              ? optimizeCloudinaryUrl(res.secure_url)
              : res.secure_url;
          onProgress?.(100);
          resolve({
            url: finalUrl,
            publicId: res.public_id,
            sizeMB: res.bytes ? Number((res.bytes / (1024 * 1024)).toFixed(2)) : sizeMB,
            mode: 'cloudinary',
          });
        } catch {
          reject(new Error('Could not parse Cloudinary response.'));
        }
      } else {
        try {
          const errJson = JSON.parse(xhr.responseText) as { error?: { message?: string } };
          reject(new Error(errJson.error?.message || `Cloudinary upload failed (${xhr.status}).`));
        } catch {
          reject(new Error(`Cloudinary upload failed (${xhr.status}).`));
        }
      }
    };

    xhr.onerror = () => reject(new Error('Network error while uploading to Cloudinary.'));
    xhr.send(formData);
  });
}
