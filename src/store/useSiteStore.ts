import { useState, useEffect, useCallback } from 'react';
import { DEFAULT_SITE_DATA } from '../data/defaultData';
import type { SiteData } from '../types';

const STORAGE_KEY = 'jiru_photography_site_data_v2';

function loadSiteData(): SiteData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_SITE_DATA;
    const parsed = JSON.parse(raw) as Partial<SiteData>;
    return {
      ...DEFAULT_SITE_DATA,
      ...parsed,
      contact: {
        ...DEFAULT_SITE_DATA.contact,
        ...(parsed.contact ?? {}),
      },
      about: {
        ...DEFAULT_SITE_DATA.about,
        ...(parsed.about ?? {}),
      },
    };
  } catch {
    return DEFAULT_SITE_DATA;
  }
}

export function useSiteStore() {
  const [data, setData] = useState<SiteData>(loadSiteData);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      // localStorage quota can be reached if user uploads many large base64 images.
      // Runtime state still works smoothly for the active session.
    }
  }, [data]);

  const updateData = useCallback((updater: (prev: SiteData) => SiteData) => {
    setData((prev) => updater(prev));
  }, []);

  const resetToDefaults = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setData(DEFAULT_SITE_DATA);
  }, []);

  return { data, updateData, resetToDefaults };
}

export function buildWhatsAppLink(
  whatsappNumber: string,
  message: string
): string {
  const cleanNumber = whatsappNumber.replace(/[^\d]/g, '') || '919876543210';
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}
