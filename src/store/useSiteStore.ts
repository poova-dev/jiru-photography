import { useState, useEffect, useCallback, useRef } from 'react';
import { DEFAULT_SITE_DATA } from '../data/defaultData';
import {
  isFirebaseConfigured,
  saveSiteDataToFirestore,
  subscribeSiteData,
} from '../lib/firebase';
import type { SiteData } from '../types';

const STORAGE_KEY = 'jiru_photography_site_data_v4';

export type SyncStatus = 'local' | 'connecting' | 'synced' | 'saving' | 'error';

function mergeWithDefaults(parsed: Partial<SiteData>): SiteData {
  return {
    ...DEFAULT_SITE_DATA,
    ...parsed,
    heroSlides:
      Array.isArray(parsed.heroSlides) && parsed.heroSlides.length > 0
        ? parsed.heroSlides
        : DEFAULT_SITE_DATA.heroSlides,
    services:
      Array.isArray(parsed.services) && parsed.services.length > 0
        ? parsed.services
        : DEFAULT_SITE_DATA.services,
    albums: Array.isArray(parsed.albums) ? parsed.albums : DEFAULT_SITE_DATA.albums,
    films: Array.isArray(parsed.films) ? parsed.films : DEFAULT_SITE_DATA.films,
    newbornGallery: Array.isArray(parsed.newbornGallery)
      ? parsed.newbornGallery
      : DEFAULT_SITE_DATA.newbornGallery,
    maternityGallery: Array.isArray(parsed.maternityGallery)
      ? parsed.maternityGallery
      : DEFAULT_SITE_DATA.maternityGallery,
    packages:
      Array.isArray(parsed.packages) && parsed.packages.length > 0
        ? parsed.packages
        : DEFAULT_SITE_DATA.packages,
    testimonials: Array.isArray(parsed.testimonials)
      ? parsed.testimonials
      : DEFAULT_SITE_DATA.testimonials,
    contact: {
      ...DEFAULT_SITE_DATA.contact,
      ...(parsed.contact ?? {}),
    },
    about: {
      ...DEFAULT_SITE_DATA.about,
      ...(parsed.about ?? {}),
      stats:
        Array.isArray(parsed.about?.stats) && parsed.about.stats.length > 0
          ? parsed.about.stats
          : DEFAULT_SITE_DATA.about.stats,
    },
  };
}

function loadSiteData(): SiteData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_SITE_DATA;
    const parsed = JSON.parse(raw) as Partial<SiteData>;
    return mergeWithDefaults(parsed);
  } catch {
    return DEFAULT_SITE_DATA;
  }
}

export function useSiteStore() {
  const [data, setData] = useState<SiteData>(loadSiteData);
  const [syncStatus, setSyncStatus] = useState<SyncStatus>(
    isFirebaseConfigured ? 'connecting' : 'local'
  );
  const [syncError, setSyncError] = useState<string | null>(null);
  const [lastSavedAt, setLastSavedAt] = useState<string | null>(null);
  const [storageWarning, setStorageWarning] = useState<string | null>(null);
  const [isDirty, setIsDirty] = useState(false);

  const isRemoteUpdateRef = useRef(false);

  // Persist to localStorage (with clear warning instead of silent failure)
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      setStorageWarning(null);
    } catch {
      setStorageWarning(
        'Browser local storage is full — changes still work for this session. Configure Cloudinary & Firebase for unlimited permanent storage.'
      );
    }
  }, [data]);

  // Real-time Firestore listener when Firebase env keys are configured
  useEffect(() => {
    if (!isFirebaseConfigured) {
      setSyncStatus('local');
      return;
    }

    setSyncStatus('connecting');
    const unsubscribe = subscribeSiteData(
      (remote) => {
        isRemoteUpdateRef.current = true;
        setData(mergeWithDefaults(remote));
        setSyncStatus('synced');
        setSyncError(null);
        setIsDirty(false);
        setLastSavedAt(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
      },
      (err) => {
        setSyncStatus('error');
        setSyncError(err.message || 'Could not sync with Firebase Firestore.');
      }
    );

    return () => {
      unsubscribe();
    };
  }, []);

  const updateData = useCallback((updater: (prev: SiteData) => SiteData) => {
    isRemoteUpdateRef.current = false;
    setData((prev) => updater(prev));
    setIsDirty(true);
  }, []);

  const saveToCloud = useCallback(async (): Promise<boolean> => {
    if (!isFirebaseConfigured) {
      setSyncStatus('local');
      setLastSavedAt(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
      setIsDirty(false);
      return true;
    }

    try {
      setSyncStatus('saving');
      setSyncError(null);
      await saveSiteDataToFirestore(data);
      setSyncStatus('synced');
      setLastSavedAt(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
      setIsDirty(false);
      return true;
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Failed to save to Firebase Firestore.';
      setSyncStatus('error');
      setSyncError(msg);
      return false;
    }
  }, [data]);

  const resetToDefaults = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setData(DEFAULT_SITE_DATA);
    setIsDirty(isFirebaseConfigured);
    setStorageWarning(null);
  }, []);

  return {
    data,
    updateData,
    resetToDefaults,
    saveToCloud,
    syncStatus,
    syncError,
    lastSavedAt,
    storageWarning,
    isDirty,
    isFirebaseConfigured,
  };
}

export function buildWhatsAppLink(
  whatsappNumber: string,
  message: string
): string {
  const cleanNumber = whatsappNumber.replace(/[^\d]/g, '') || '919876543210';
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}
