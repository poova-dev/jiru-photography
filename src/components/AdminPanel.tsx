import { useState } from 'react';
import {
  ArrowLeft,
  LayoutDashboard,
  Film,
  Sparkles,
  Trash2,
  Plus,
  RotateCcw,
  CheckCircle2,
  AlertTriangle,
  Upload,
  UserCheck,
  PhoneCall,
  Heart,
  Baby,
  Camera,
  ChevronRight,
  Star,
  X,
  Cloud,
  CloudOff,
  Save,
  Link2,
  Loader2,
  MessageSquareQuote,
} from 'lucide-react';
import { MaternityIcon } from './MaternityIcon';
import { LIMITS } from '../types';
import type { ClientAlbum, SiteData, WeddingFilm } from '../types';
import type { SyncStatus } from '../store/useSiteStore';
import { isCloudinaryConfigured, uploadMediaFile } from '../lib/cloudinary';
import { isFirebaseConfigured } from '../lib/firebase';

interface AdminPanelProps {
  data: SiteData;
  initialTab?: string;
  onUpdateData: (updater: (prev: SiteData) => SiteData) => void;
  onReset: () => void;
  onSaveToCloud: () => Promise<boolean>;
  syncStatus: SyncStatus;
  syncError: string | null;
  lastSavedAt: string | null;
  storageWarning: string | null;
  isDirty: boolean;
  onBackHome: () => void;
}

type AdminTab =
  | 'overview'
  | 'branding'
  | 'weddings'
  | 'prepost'
  | 'films'
  | 'newborn'
  | 'maternity'
  | 'about'
  | 'contact';

export function AdminPanel({
  data,
  initialTab = 'overview',
  onUpdateData,
  onReset,
  onSaveToCloud,
  syncStatus,
  syncError,
  lastSavedAt,
  storageWarning,
  isDirty,
  onBackHome,
}: AdminPanelProps) {
  const validInitial = (
    [
      'overview',
      'branding',
      'weddings',
      'prepost',
      'films',
      'newborn',
      'maternity',
      'about',
      'contact',
    ].includes(initialTab)
      ? initialTab
      : 'overview'
  ) as AdminTab;

  const [tab, setTab] = useState<AdminTab>(validInitial);
  const [notice, setNotice] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const [editingAlbumId, setEditingAlbumId] = useState<string | null>(null);
  const [uploadState, setUploadState] = useState<{
    active: boolean;
    label: string;
    percent: number;
  }>({ active: false, label: '', percent: 0 });
  const [urlDraft, setUrlDraft] = useState<Record<string, string>>({});

  const flash = (type: 'ok' | 'err', text: string) => {
    setNotice({ type, text });
    window.setTimeout(() => setNotice(null), 4500);
  };

  const validateFileSize = (file: File, kind: 'image' | 'video'): number | null => {
    const sizeMB = file.size / (1024 * 1024);
    const limit = kind === 'image' ? LIMITS.MAX_IMAGE_MB : LIMITS.MAX_VIDEO_MB;
    if (sizeMB > limit) {
      flash('err', `"${file.name}" (${sizeMB.toFixed(1)} MB) exceeds the ${limit} MB ${kind} limit.`);
      return null;
    }
    return Number(sizeMB.toFixed(2));
  };

  const uploadSingle = async (
    file: File,
    folder: string,
    resourceType: 'image' | 'video' = 'image'
  ) => {
    if (validateFileSize(file, resourceType) === null) return null;
    try {
      setUploadState({ active: true, label: `Uploading ${file.name}...`, percent: 5 });
      const result = await uploadMediaFile(file, {
        folder,
        resourceType,
        onProgress: (percent) =>
          setUploadState({ active: true, label: `Uploading ${file.name}...`, percent }),
      });
      return result;
    } catch (err) {
      flash('err', err instanceof Error ? err.message : 'Upload failed.');
      return null;
    } finally {
      setUploadState({ active: false, label: '', percent: 0 });
    }
  };

  const weddingAlbums = data.albums.filter((a) => a.category === 'wedding-photography');
  const prePostAlbums = data.albums.filter((a) => a.category === 'pre-post-wedding');
  const totalPhotos =
    data.albums.reduce((sum, a) => sum + a.photos.length, 0) +
    data.newbornGallery.length +
    data.maternityGallery.length;

  const switchTab = (next: AdminTab) => {
    setTab(next);
    setEditingAlbumId(null);
  };

  const handleManualSave = async () => {
    const ok = await onSaveToCloud();
    if (ok) {
      flash(
        'ok',
        isFirebaseConfigured
          ? 'Saved to Firebase Firestore — live for all visitors!'
          : 'Saved locally (add Firebase keys in .env.local to publish live).'
      );
    } else {
      flash('err', syncError || 'Failed to save to Firebase Firestore.');
    }
  };

  const handleLogoUpload = async (input: HTMLInputElement) => {
    const file = input.files?.[0];
    input.value = '';
    if (!file) return;
    const res = await uploadSingle(file, 'jiru-photography/branding', 'image');
    if (!res) return;
    onUpdateData((prev) => ({ ...prev, logoUrl: res.url }));
    flash(
      'ok',
      res.mode === 'cloudinary'
        ? 'Studio logo uploaded to Cloudinary.'
        : 'Studio logo updated (local preview).'
    );
  };

  const handleMaternityIconUpload = async (input: HTMLInputElement) => {
    const file = input.files?.[0];
    input.value = '';
    if (!file) return;
    const res = await uploadSingle(file, 'jiru-photography/branding', 'image');
    if (!res) return;
    onUpdateData((prev) => ({ ...prev, maternityIconUrl: res.url }));
    flash(
      'ok',
      res.mode === 'cloudinary'
        ? 'Maternity icon uploaded to Cloudinary.'
        : 'Maternity icon updated (local preview).'
    );
  };

  const handleHomepageVideoUpload = async (
    field: 'deliverablesVideoUrl' | 'qualityVideoUrl',
    input: HTMLInputElement
  ) => {
    const file = input.files?.[0];
    input.value = '';
    if (!file) return;
    const res = await uploadSingle(file, 'jiru-photography/videos', 'video');
    if (!res) return;
    onUpdateData((prev) => ({ ...prev, [field]: res.url }));
    flash(
      'ok',
      res.mode === 'cloudinary'
        ? `Video uploaded to Cloudinary (${res.sizeMB} MB).`
        : 'Video attached for this session preview (configure Cloudinary for permanent hosting).'
    );
  };

  const handleAddHeroSlide = async (input: HTMLInputElement) => {
    const file = input.files?.[0];
    input.value = '';
    if (!file) return;
    if (data.heroSlides.length >= LIMITS.MAX_HERO_SLIDES) {
      flash('err', `Hero carousel is limited to ${LIMITS.MAX_HERO_SLIDES} slides.`);
      return;
    }
    const res = await uploadSingle(file, 'jiru-photography/hero', 'image');
    if (!res) return;
    onUpdateData((prev) => ({
      ...prev,
      heroSlides: [
        ...prev.heroSlides,
        {
          id: `hero-${Date.now()}`,
          imageUrl: res.url,
          eyebrow: 'JIRU PHOTOGRAPHY',
          headline: 'Timeless Moments\nCaptured With\nSoul & Grace',
          subtext: 'Authentic weddings, outdoor shoots, newborn, and maternity portraits.',
          sizeMB: res.sizeMB,
        },
      ],
    }));
    flash(
      'ok',
      res.mode === 'cloudinary'
        ? 'Added hero slide (Cloudinary).'
        : 'Added hero slide (local preview).'
    );
  };

  const handleReplaceHeroImage = async (slideId: string, input: HTMLInputElement) => {
    const file = input.files?.[0];
    input.value = '';
    if (!file) return;
    const res = await uploadSingle(file, 'jiru-photography/hero', 'image');
    if (!res) return;
    onUpdateData((prev) => ({
      ...prev,
      heroSlides: prev.heroSlides.map((s) =>
        s.id === slideId ? { ...s, imageUrl: res.url, sizeMB: res.sizeMB } : s
      ),
    }));
    flash('ok', 'Hero slide image updated.');
  };

  const handleCreateClient = (category: 'wedding-photography' | 'pre-post-wedding') => {
    const id = `${category === 'wedding-photography' ? 'wed' : 'pre'}-${Date.now()}`;
    const newAlbum: ClientAlbum = {
      id,
      category,
      coupleName: 'New Couple',
      eventTitle: category === 'wedding-photography' ? 'Wedding Celebration' : 'Engagement / Outdoor Shoot',
      location: 'Madurai',
      date: new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' }),
      coverUrl:
        category === 'wedding-photography'
          ? '/images/albums/rajesh-kalpana-wedding/12.webp'
          : '/images/albums/nikila-praveen-engagement/07.webp',
      description: '',
      photos: [],
    };
    onUpdateData((prev) => ({ ...prev, albums: [newAlbum, ...prev.albums] }));
    setEditingAlbumId(id);
    flash('ok', 'Created new client album. Update details and upload photos below.');
  };

  const handleDeleteClient = (albumId: string) => {
    onUpdateData((prev) => ({
      ...prev,
      albums: prev.albums.filter((a) => a.id !== albumId),
    }));
    if (editingAlbumId === albumId) setEditingAlbumId(null);
    flash('ok', 'Client album deleted.');
  };

  const handleAlbumPhotoUpload = async (
    albumId: string,
    category: 'wedding-photography' | 'pre-post-wedding',
    input: HTMLInputElement
  ) => {
    const files = input.files ? Array.from(input.files) : [];
    input.value = '';
    if (files.length === 0) return;

    const folder = `jiru-photography/${category === 'wedding-photography' ? 'weddings' : 'pre-post'}/${albumId}`;
    const added: { id: string; url: string; caption: string; sizeMB: number; uploadedAt: string }[] = [];

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      if (validateFileSize(file, 'image') === null) continue;
      try {
        setUploadState({
          active: true,
          label: `Uploading ${i + 1} of ${files.length}: ${file.name}`,
          percent: Math.round((i / files.length) * 100),
        });
        const res = await uploadMediaFile(file, {
          folder,
          resourceType: 'image',
          onProgress: (p) => {
            const overall = Math.round(((i + p / 100) / files.length) * 100);
            setUploadState({
              active: true,
              label: `Uploading ${i + 1} of ${files.length}: ${file.name}`,
              percent: overall,
            });
          },
        });
        added.push({
          id: `ph-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          url: res.url,
          caption: file.name.replace(/\.[^.]+$/, ''),
          sizeMB: res.sizeMB,
          uploadedAt: new Date().toISOString(),
        });
      } catch (err) {
        flash('err', err instanceof Error ? err.message : `Failed to upload ${file.name}.`);
      }
    }

    setUploadState({ active: false, label: '', percent: 0 });

    if (added.length > 0) {
      onUpdateData((prev) => ({
        ...prev,
        albums: prev.albums.map((a) => {
          if (a.id !== albumId) return a;
          const updatedPhotos = [...a.photos, ...added];
          return {
            ...a,
            coverUrl: a.photos.length === 0 ? added[0].url : a.coverUrl,
            photos: updatedPhotos,
          };
        }),
      }));
      flash(
        'ok',
        `Uploaded ${added.length} photo(s) ${
          isCloudinaryConfigured ? 'to Cloudinary' : '(local preview mode)'
        }.`
      );
    }
  };

  const handleAddAlbumPhotoByUrl = (albumId: string) => {
    const key = `album-${albumId}`;
    const raw = (urlDraft[key] ?? '').trim();
    if (!raw) return;
    onUpdateData((prev) => ({
      ...prev,
      albums: prev.albums.map((a) => {
        if (a.id !== albumId) return a;
        const nextPhotos = [
          ...a.photos,
          {
            id: `ph-${Date.now()}`,
            url: raw,
            caption: `${a.coupleName} ${a.photos.length + 1}`,
            sizeMB: 0,
            uploadedAt: new Date().toISOString(),
          },
        ];
        return {
          ...a,
          coverUrl: a.photos.length === 0 ? raw : a.coverUrl,
          photos: nextPhotos,
        };
      }),
    }));
    setUrlDraft((d) => ({ ...d, [key]: '' }));
    flash('ok', 'Added photo from URL.');
  };

  const handleDeleteAlbumPhoto = (albumId: string, photoId: string) => {
    onUpdateData((prev) => ({
      ...prev,
      albums: prev.albums.map((a) => {
        if (a.id !== albumId) return a;
        const deleted = a.photos.find((ph) => ph.id === photoId);
        const remaining = a.photos.filter((ph) => ph.id !== photoId);
        const nextCover =
          deleted && a.coverUrl === deleted.url
            ? remaining[0]?.url || a.coverUrl
            : a.coverUrl;
        return {
          ...a,
          coverUrl: nextCover,
          photos: remaining,
        };
      }),
    }));
  };

  const handleCollageUpload = async (
    target: 'newbornGallery' | 'maternityGallery',
    input: HTMLInputElement
  ) => {
    const files = input.files ? Array.from(input.files) : [];
    input.value = '';
    if (files.length === 0) return;

    const folder = `jiru-photography/${target === 'newbornGallery' ? 'newborn' : 'maternity'}`;
    const added: { id: string; url: string; caption: string; sizeMB: number; uploadedAt: string }[] = [];

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      if (validateFileSize(file, 'image') === null) continue;
      try {
        setUploadState({
          active: true,
          label: `Uploading ${i + 1} of ${files.length}: ${file.name}`,
          percent: Math.round((i / files.length) * 100),
        });
        const res = await uploadMediaFile(file, {
          folder,
          resourceType: 'image',
          onProgress: (p) => {
            const overall = Math.round(((i + p / 100) / files.length) * 100);
            setUploadState({
              active: true,
              label: `Uploading ${i + 1} of ${files.length}: ${file.name}`,
              percent: overall,
            });
          },
        });
        added.push({
          id: `col-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          url: res.url,
          caption: file.name.replace(/\.[^.]+$/, ''),
          sizeMB: res.sizeMB,
          uploadedAt: new Date().toISOString(),
        });
      } catch (err) {
        flash('err', err instanceof Error ? err.message : `Failed to upload ${file.name}.`);
      }
    }

    setUploadState({ active: false, label: '', percent: 0 });

    if (added.length > 0) {
      onUpdateData((prev) => ({
        ...prev,
        [target]: [...prev[target], ...added],
      }));
      flash(
        'ok',
        `Uploaded ${added.length} photo(s) ${
          isCloudinaryConfigured ? 'to Cloudinary' : '(local preview mode)'
        }.`
      );
    }
  };

  const handleAddCollageByUrl = (target: 'newbornGallery' | 'maternityGallery') => {
    const raw = (urlDraft[target] ?? '').trim();
    if (!raw) return;
    onUpdateData((prev) => ({
      ...prev,
      [target]: [
        ...prev[target],
        {
          id: `col-${Date.now()}`,
          url: raw,
          caption: target === 'newbornGallery' ? 'Newborn portrait' : 'Maternity portrait',
          sizeMB: 0,
          uploadedAt: new Date().toISOString(),
        },
      ],
    }));
    setUrlDraft((d) => ({ ...d, [target]: '' }));
    flash('ok', 'Added photo from URL.');
  };

  const handleAddFilm = () => {
    const newFilm: WeddingFilm = {
      id: `film-${Date.now()}`,
      title: 'Wedding Highlight',
      coupleName: 'New Couple',
      location: 'Madurai',
      duration: '03:00',
      thumbnailUrl: '/images/albums/selva-mounikasri-reception/05.webp',
      videoUrl: '',
      sizeMB: 0,
      description: 'Cinematic wedding highlight film.',
    };
    onUpdateData((prev) => ({ ...prev, films: [newFilm, ...prev.films] }));
    flash('ok', 'Added new film slot.');
  };

  const handleFilmUpload = async (filmId: string, input: HTMLInputElement) => {
    const file = input.files?.[0];
    input.value = '';
    if (!file) return;
    const res = await uploadSingle(file, 'jiru-photography/films', 'video');
    if (!res) return;
    onUpdateData((prev) => ({
      ...prev,
      films: prev.films.map((f) =>
        f.id === filmId ? { ...f, videoUrl: res.url, sizeMB: res.sizeMB } : f
      ),
    }));
    flash(
      'ok',
      res.mode === 'cloudinary'
        ? `Film uploaded to Cloudinary (${res.sizeMB} MB).`
        : `Video ready for preview (${res.sizeMB} MB). Add Cloudinary keys or paste an MP4 URL for permanent hosting.`
    );
  };

  const handleFilmThumbUpload = async (filmId: string, input: HTMLInputElement) => {
    const file = input.files?.[0];
    input.value = '';
    if (!file) return;
    const res = await uploadSingle(file, 'jiru-photography/films/thumbs', 'image');
    if (!res) return;
    onUpdateData((prev) => ({
      ...prev,
      films: prev.films.map((f) => (f.id === filmId ? { ...f, thumbnailUrl: res.url } : f)),
    }));
    flash('ok', 'Film thumbnail updated.');
  };

  const navGroups: {
    heading: string;
    items: { id: AdminTab; label: string; icon: typeof Camera; count?: string }[];
  }[] = [
    {
      heading: 'General',
      items: [
        { id: 'overview', label: 'Overview', icon: LayoutDashboard },
        {
          id: 'branding',
          label: 'Hero & Logo',
          icon: Sparkles,
          count: `${data.heroSlides.length}/${LIMITS.MAX_HERO_SLIDES}`,
        },
      ],
    },
    {
      heading: 'Portfolio',
      items: [
        {
          id: 'weddings',
          label: 'Weddings',
          icon: Camera,
          count: String(weddingAlbums.length),
        },
        {
          id: 'prepost',
          label: 'Pre & Post Wedding',
          icon: Heart,
          count: String(prePostAlbums.length),
        },
        {
          id: 'films',
          label: 'Wedding Films',
          icon: Film,
          count: String(data.films.length),
        },
        {
          id: 'newborn',
          label: 'Newborn',
          icon: Baby,
          count: String(data.newbornGallery.length),
        },
        {
          id: 'maternity',
          label: 'Maternity',
          icon: MaternityIcon as typeof Camera,
          count: String(data.maternityGallery.length),
        },
      ],
    },
    {
      heading: 'Studio',
      items: [
        { id: 'about', label: 'About, Offers & Reviews', icon: UserCheck },
        { id: 'contact', label: 'Contact & WhatsApp', icon: PhoneCall },
      ],
    },
  ];

  const activeCategoryKey =
    tab === 'weddings' ? 'wedding-photography' : 'pre-post-wedding';
  const activeAlbums = tab === 'weddings' ? weddingAlbums : prePostAlbums;
  const editingAlbum = activeAlbums.find((a) => a.id === editingAlbumId) ?? null;

  const inputClass =
    'w-full px-3 py-2 rounded-lg bg-white border border-[#E2E2DE] text-[13px] text-[#181816] placeholder-[#9A9A92] focus:outline-none focus:border-[#A6863E] focus:ring-2 focus:ring-[#A6863E]/15 transition-all';
  const labelClass = 'block text-[11px] font-semibold uppercase tracking-[0.06em] text-[#66665E] mb-1.5';

  return (
    <div className="min-h-screen bg-[#F4F4F2] text-[#181816] pt-20 pb-16 font-sans">
      {/* Top Admin Utility Bar */}
      <div className="sticky top-[68px] z-30 bg-white/95 backdrop-blur border-b border-[#E5E5E1]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              onClick={onBackHome}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[#E2E2DE] text-xs font-medium text-[#3A3A35] hover:bg-[#F4F4F2] transition-colors cursor-pointer shrink-0"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              View Site
            </button>
            <span className="h-4 w-[1px] bg-[#E2E2DE] hidden sm:block" />
            <div className="hidden sm:flex items-center gap-2 text-xs text-[#6E6E66] truncate">
              <span className="font-semibold text-[#181816]">Studio CMS</span>
              <ChevronRight className="w-3.5 h-3.5 text-[#B0B0A8]" />
              <span className="capitalize">
                {tab === 'prepost' ? 'Pre & Post Wedding' : tab === 'about' ? 'About, Offers & Reviews' : tab}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {/* Sync Status Pill */}
            <span
              className={`hidden md:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium border ${
                syncStatus === 'synced'
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                  : syncStatus === 'saving' || syncStatus === 'connecting'
                  ? 'bg-amber-50 border-amber-200 text-amber-800'
                  : syncStatus === 'error'
                  ? 'bg-red-50 border-red-200 text-red-700'
                  : 'bg-[#F4F4F2] border-[#E2E2DE] text-[#66665E]'
              }`}
            >
              {syncStatus === 'synced' ? (
                <Cloud className="w-3.5 h-3.5" />
              ) : syncStatus === 'saving' || syncStatus === 'connecting' ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <CloudOff className="w-3.5 h-3.5" />
              )}
              {syncStatus === 'synced'
                ? `Synced${lastSavedAt ? ` · ${lastSavedAt}` : ''}`
                : syncStatus === 'saving'
                ? 'Saving...'
                : syncStatus === 'connecting'
                ? 'Connecting...'
                : syncStatus === 'error'
                ? 'Sync Error'
                : 'Local Mode'}
            </span>

            <button
              onClick={handleManualSave}
              disabled={syncStatus === 'saving'}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                isDirty
                  ? 'bg-[#181816] text-[#D9BA77] hover:bg-[#2B2B27]'
                  : 'bg-[#EFEFEB] text-[#44443E] hover:bg-[#E5E5DF]'
              }`}
            >
              {syncStatus === 'saving' ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Save className="w-3.5 h-3.5" />
              )}
              {isFirebaseConfigured ? 'Save to Cloud' : 'Save'}
            </button>

            <button
              onClick={() => {
                if (window.confirm('Restore all demo content? Unsaved changes will be reset.')) {
                  onReset();
                  setEditingAlbumId(null);
                  flash('ok', 'Demo content restored.');
                }
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium text-[#6E6E66] hover:text-[#181816] hover:bg-[#F4F4F2] transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Reset Demo</span>
            </button>
          </div>
        </div>
      </div>

      {/* Live Upload Progress Bar */}
      {uploadState.active && (
        <div className="fixed bottom-20 left-1/2 -translate-x-1/2 z-[125] w-[92%] max-w-md bg-[#181816] text-white rounded-xl p-4 shadow-2xl border border-[#D9BA77]/40">
          <div className="flex items-center justify-between text-xs mb-2 gap-3">
            <span className="truncate font-medium flex items-center gap-2">
              <Loader2 className="w-3.5 h-3.5 text-[#D9BA77] animate-spin shrink-0" />
              {uploadState.label}
            </span>
            <span className="tabular-nums text-[#D9BA77] font-semibold">{uploadState.percent}%</span>
          </div>
          <div className="w-full h-1.5 rounded-full bg-white/15 overflow-hidden">
            <div
              className="h-full bg-[#D9BA77] transition-all duration-200"
              style={{ width: `${uploadState.percent}%` }}
            />
          </div>
        </div>
      )}

      {/* Floating Toast Notification */}
      {notice && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[120] animate-fade-in">
          <div
            className={`flex items-center gap-2.5 px-4 py-2.5 rounded-lg text-xs font-medium shadow-xl border ${
              notice.type === 'ok'
                ? 'bg-[#181816] border-[#2E2E2A] text-[#F5F5F0]'
                : 'bg-[#7F1D1D] border-[#991B1B] text-white'
            }`}
          >
            {notice.type === 'ok' ? (
              <CheckCircle2 className="w-4 h-4 text-[#D9BA77] shrink-0" />
            ) : (
              <AlertTriangle className="w-4 h-4 text-red-200 shrink-0" />
            )}
            <span>{notice.text}</span>
            <button
              onClick={() => setNotice(null)}
              className="ml-1 opacity-70 hover:opacity-100 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* Main Grid */}
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 pt-6 space-y-4">
        {/* Storage / Backend Status Banner */}
        {(storageWarning || syncError) && (
          <div className="flex items-start gap-2.5 px-4 py-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs">
            <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-amber-600" />
            <span>{syncError || storageWarning}</span>
          </div>
        )}

        <div className="grid lg:grid-cols-[240px_1fr] gap-6 items-start">
          {/* Sidebar */}
          <aside className="bg-white rounded-xl border border-[#E5E5E1] p-2.5 lg:p-3 lg:sticky lg:top-[140px]">
            <nav className="flex lg:hidden items-center gap-1.5 overflow-x-auto no-scrollbar">
              {navGroups.flatMap((g) => g.items).map((item) => {
                const Icon = item.icon;
                const active = tab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => switchTab(item.id)}
                    className={`shrink-0 flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      active
                        ? 'bg-[#181816] text-white'
                        : 'text-[#44443E] bg-[#F4F4F2] hover:bg-[#EAEAE5]'
                    }`}
                  >
                    <Icon
                      className={`w-3.5 h-3.5 shrink-0 ${
                        active ? 'text-[#D9BA77]' : 'text-[#8C8C84]'
                      }`}
                    />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>

            <div className="hidden lg:block space-y-5">
              {navGroups.map((group) => (
                <div key={group.heading}>
                  <p className="px-3 mb-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#9A9A92]">
                    {group.heading}
                  </p>
                  <nav className="space-y-0.5">
                    {group.items.map((item) => {
                      const Icon = item.icon;
                      const active = tab === item.id;
                      return (
                        <button
                          key={item.id}
                          onClick={() => switchTab(item.id)}
                          className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-lg text-[13px] font-medium transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#181816] text-white'
                              : 'text-[#44443E] hover:bg-[#F4F4F2]'
                          }`}
                        >
                          <span className="flex items-center gap-2.5 truncate">
                            <Icon
                              className={`w-4 h-4 shrink-0 ${
                                active ? 'text-[#D9BA77]' : 'text-[#8C8C84]'
                              }`}
                            />
                            <span className="truncate">{item.label}</span>
                          </span>
                          {item.count && (
                            <span
                              className={`text-[11px] tabular-nums px-1.5 py-0.5 rounded-md ${
                                active
                                  ? 'bg-white/15 text-[#E5E5DF]'
                                  : 'bg-[#F2F2EE] text-[#6E6E66]'
                              }`}
                            >
                              {item.count}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </nav>
                </div>
              ))}
            </div>
          </aside>

          {/* Content Workspace */}
          <main className="min-w-0 space-y-6">
            {/* OVERVIEW */}
            {tab === 'overview' && (
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                  <div>
                    <h1 className="text-2xl font-semibold tracking-tight text-[#181816]">
                      Studio Overview
                    </h1>
                    <p className="text-sm text-[#6E6E66] mt-0.5">
                      Manage albums, films, galleries, offers, and live cloud sync.
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      switchTab('weddings');
                      handleCreateClient('wedding-photography');
                    }}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#181816] text-white text-xs font-medium hover:bg-[#2B2B27] transition-colors cursor-pointer self-start"
                  >
                    <Plus className="w-3.5 h-3.5 text-[#D9BA77]" />
                    New Wedding Client
                  </button>
                </div>

                {/* Backend Connection Health Card */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="bg-white rounded-xl border border-[#E5E5E1] p-5 flex items-start justify-between gap-3">
                    <div>
                      <p className="text-xs font-semibold text-[#181816] flex items-center gap-2">
                        Firebase Firestore
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wide ${
                            isFirebaseConfigured
                              ? 'bg-emerald-50 text-emerald-700'
                              : 'bg-amber-50 text-amber-700'
                          }`}
                        >
                          {isFirebaseConfigured ? 'Connected' : 'Dummy / Local'}
                        </span>
                      </p>
                      <p className="text-xs text-[#6E6E66] mt-1.5 leading-relaxed">
                        {isFirebaseConfigured
                          ? 'Real-time database sync active. Click "Save to Cloud" after edits to publish live to all visitors.'
                          : 'Currently running on local demo data (localStorage). Add VITE_FIREBASE_* keys in .env.local to enable live database sync.'}
                      </p>
                    </div>
                    {isFirebaseConfigured ? (
                      <Cloud className="w-5 h-5 text-emerald-600 shrink-0" />
                    ) : (
                      <CloudOff className="w-5 h-5 text-amber-500 shrink-0" />
                    )}
                  </div>

                  <div className="bg-white rounded-xl border border-[#E5E5E1] p-5 flex items-start justify-between gap-3">
                    <div>
                      <p className="text-xs font-semibold text-[#181816] flex items-center gap-2">
                        Cloudinary Uploads
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wide ${
                            isCloudinaryConfigured
                              ? 'bg-emerald-50 text-emerald-700'
                              : 'bg-amber-50 text-amber-700'
                          }`}
                        >
                          {isCloudinaryConfigured ? 'Connected' : 'Local Preview'}
                        </span>
                      </p>
                      <p className="text-xs text-[#6E6E66] mt-1.5 leading-relaxed">
                        {isCloudinaryConfigured
                          ? 'Direct image & video uploads go straight to Cloudinary with automatic WebP optimization.'
                          : 'Uploads currently compress locally for preview only. Add VITE_CLOUDINARY_CLOUD_NAME & VITE_CLOUDINARY_UPLOAD_PRESET in .env.local.'}
                      </p>
                    </div>
                    {isCloudinaryConfigured ? (
                      <Upload className="w-5 h-5 text-emerald-600 shrink-0" />
                    ) : (
                      <Upload className="w-5 h-5 text-amber-500 shrink-0" />
                    )}
                  </div>
                </div>

                {/* Metrics */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  {[
                    {
                      label: 'Wedding Clients',
                      value: weddingAlbums.length,
                      sub: 'Connected to Weddings tab',
                      onClick: () => switchTab('weddings'),
                    },
                    {
                      label: 'Pre & Post Clients',
                      value: prePostAlbums.length,
                      sub: 'Connected to Pre & Post tab',
                      onClick: () => switchTab('prepost'),
                    },
                    {
                      label: 'Wedding Films',
                      value: data.films.length,
                      sub: 'Cloudinary / MP4 URL',
                      onClick: () => switchTab('films'),
                    },
                    {
                      label: 'Total Photos',
                      value: totalPhotos,
                      sub: `${data.newbornGallery.length} newborn • ${data.maternityGallery.length} maternity`,
                      onClick: () => switchTab('newborn'),
                    },
                  ].map((stat) => (
                    <button
                      key={stat.label}
                      onClick={stat.onClick}
                      className="text-left bg-white rounded-xl border border-[#E5E5E1] p-5 hover:border-[#A6863E] transition-colors cursor-pointer"
                    >
                      <p className="text-xs font-medium text-[#6E6E66]">{stat.label}</p>
                      <p className="text-3xl font-semibold text-[#181816] mt-2 tabular-nums">
                        {stat.value}
                      </p>
                      <p className="text-[11px] text-[#9A9A92] mt-1">{stat.sub}</p>
                    </button>
                  ))}
                </div>

                {/* Quick Manage */}
                <div className="bg-white rounded-xl border border-[#E5E5E1] overflow-hidden">
                  <div className="px-5 py-4 border-b border-[#EFEFEB]">
                    <h2 className="text-sm font-semibold text-[#181816]">Quick Manage</h2>
                  </div>
                  <div className="divide-y divide-[#EFEFEB]">
                    {[
                      {
                        title: 'Hero Carousel & Studio Logo',
                        desc: `${data.heroSlides.length} of ${LIMITS.MAX_HERO_SLIDES} slides active`,
                        target: 'branding' as AdminTab,
                      },
                      {
                        title: 'Wedding Photography Albums',
                        desc: `${weddingAlbums.length} client albums • Live sync with Home & Portfolio`,
                        target: 'weddings' as AdminTab,
                      },
                      {
                        title: 'Pre & Post Wedding Albums',
                        desc: `${prePostAlbums.length} client albums • Live sync with Home & Portfolio`,
                        target: 'prepost' as AdminTab,
                      },
                      {
                        title: 'Wedding Films',
                        desc: `${data.films.length} films • Cloud upload or direct MP4 URL`,
                        target: 'films' as AdminTab,
                      },
                      {
                        title: 'Newborn & Maternity Galleries',
                        desc: `${data.newbornGallery.length} newborn • ${data.maternityGallery.length} maternity photos`,
                        target: 'newborn' as AdminTab,
                      },
                      {
                        title: 'About, Offers & Testimonials',
                        desc: 'Updates Home, About & Offers pages together',
                        target: 'about' as AdminTab,
                      },
                    ].map((row) => (
                      <button
                        key={row.title}
                        onClick={() => switchTab(row.target)}
                        className="w-full px-5 py-3.5 flex items-center justify-between hover:bg-[#FAFAF8] transition-colors text-left cursor-pointer"
                      >
                        <div>
                          <p className="text-sm font-medium text-[#181816]">{row.title}</p>
                          <p className="text-xs text-[#78786F] mt-0.5">{row.desc}</p>
                        </div>
                        <ChevronRight className="w-4 h-4 text-[#A0A098]" />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* BRANDING & HERO */}
            {tab === 'branding' && (
              <div className="space-y-6">
                <div>
                  <h1 className="text-2xl font-semibold tracking-tight text-[#181816]">
                    Hero &amp; Logo
                  </h1>
                  <p className="text-sm text-[#6E6E66] mt-0.5">
                    Update your brand logo, homepage videos, and up to {LIMITS.MAX_HERO_SLIDES} hero slides.
                  </p>
                </div>

                {/* Logo Card */}
                <section className="bg-white rounded-xl border border-[#E5E5E1] p-6 space-y-4">
                  <div>
                    <h2 className="text-sm font-semibold text-[#181816] mb-1">Studio Logo</h2>
                    <p className="text-xs text-[#78786F]">
                      PNG, SVG, or WebP with transparent background works best.
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-4">
                    <div className="h-16 px-6 rounded-lg bg-[#181816] flex items-center justify-center min-w-[160px]">
                      {data.logoUrl ? (
                        <img src={data.logoUrl} alt="Studio logo" className="h-10 w-auto object-contain" />
                      ) : (
                        <span className="font-accent inline-flex items-baseline text-lg tracking-[0.22em] text-[#D9BA77]">
                          JIRU
                        </span>
                      )}
                    </div>
                    <label className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#181816] text-white text-xs font-medium hover:bg-[#2B2B27] cursor-pointer">
                      <Upload className="w-3.5 h-3.5 text-[#D9BA77]" />
                      Upload Logo
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => handleLogoUpload(e.currentTarget)}
                      />
                    </label>
                    {data.logoUrl && (
                      <button
                        onClick={() => onUpdateData((p) => ({ ...p, logoUrl: null }))}
                        className="text-xs font-medium text-[#B91C1C] hover:underline cursor-pointer"
                      >
                        Reset to default
                      </button>
                    )}
                  </div>
                  <input
                    type="url"
                    value={data.logoUrl ?? ''}
                    onChange={(e) =>
                      onUpdateData((p) => ({ ...p, logoUrl: e.target.value || null }))
                    }
                    placeholder="Or paste logo image URL (https://res.cloudinary.com/...)"
                    className={inputClass}
                  />
                </section>

                {/* Maternity Icon Card */}
                <section className="bg-white rounded-xl border border-[#E5E5E1] p-6 space-y-4">
                  <div>
                    <h2 className="text-sm font-semibold text-[#181816] mb-1">
                      Maternity Icon (PNG)
                    </h2>
                    <p className="text-xs text-[#78786F]">
                      Overrides the default icon in the Category Bar and Services page.
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-4">
                    <div className="h-16 w-16 rounded-lg bg-[#F7F5F0] border border-[#E2DBC9] flex items-center justify-center">
                      {data.maternityIconUrl ? (
                        <img
                          src={data.maternityIconUrl}
                          alt="Maternity icon preview"
                          className="w-8 h-8 object-contain"
                        />
                      ) : (
                        <MaternityIcon className="w-7 h-7 text-[#1C1B15] stroke-[1.4]" />
                      )}
                    </div>
                    <label className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#181816] text-white text-xs font-medium hover:bg-[#2B2B27] cursor-pointer">
                      <Upload className="w-3.5 h-3.5 text-[#D9BA77]" />
                      Upload Maternity PNG
                      <input
                        type="file"
                        accept="image/png,image/svg+xml,image/webp,image/*"
                        className="hidden"
                        onChange={(e) => handleMaternityIconUpload(e.currentTarget)}
                      />
                    </label>
                    {data.maternityIconUrl && (
                      <button
                        onClick={() =>
                          onUpdateData((p) => ({ ...p, maternityIconUrl: undefined }))
                        }
                        className="text-xs font-medium text-[#B91C1C] hover:underline cursor-pointer"
                      >
                        Reset to default
                      </button>
                    )}
                  </div>
                </section>

                {/* Homepage Deliverables Videos Card */}
                <section className="bg-white rounded-xl border border-[#E5E5E1] p-6 space-y-5">
                  <div>
                    <h2 className="text-sm font-semibold text-[#181816] mb-1">
                      Homepage Deliverables Videos
                    </h2>
                    <p className="text-xs text-[#78786F]">
                      Upload directly to Cloudinary or paste a hosted MP4/WebM URL.
                    </p>
                  </div>
                  {(
                    [
                      ['deliverablesVideoUrl', 'Album Deliverables Reel (under Captured Stories)'],
                      ['qualityVideoUrl', 'Deliverables & Quality Video (dark showcase banner)'],
                    ] as const
                  ).map(([field, title]) => (
                    <div
                      key={field}
                      className="p-4 rounded-xl bg-[#FAFAF8] border border-[#E8E8E4] space-y-3"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-[#181816]">{title}</span>
                        {data[field] && (
                          <button
                            onClick={() => onUpdateData((p) => ({ ...p, [field]: '' }))}
                            className="text-xs font-medium text-[#B91C1C] hover:underline cursor-pointer"
                          >
                            Clear video
                          </button>
                        )}
                      </div>
                      <input
                        type="url"
                        value={data[field] ?? ''}
                        onChange={(e) =>
                          onUpdateData((p) => ({ ...p, [field]: e.target.value }))
                        }
                        placeholder="https://res.cloudinary.com/.../video.mp4"
                        className={inputClass}
                      />
                      <label className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-[#E2E2DE] bg-white text-xs font-medium text-[#3A3A35] hover:bg-[#F4F4F2] cursor-pointer">
                        <Upload className="w-3.5 h-3.5" />
                        Upload Video (max {LIMITS.MAX_VIDEO_MB} MB)
                        <input
                          type="file"
                          accept="video/*"
                          className="hidden"
                          onChange={(e) => handleHomepageVideoUpload(field, e.currentTarget)}
                        />
                      </label>
                    </div>
                  ))}
                </section>

                {/* Hero Slides */}
                <section className="bg-white rounded-xl border border-[#E5E5E1] p-6">
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                    <div>
                      <h2 className="text-sm font-semibold text-[#181816]">
                        Hero Carousel Slides ({data.heroSlides.length} / {LIMITS.MAX_HERO_SLIDES})
                      </h2>
                      <p className="text-xs text-[#78786F] mt-0.5">
                        Use landscape photos (16:9 or 3:2) for crisp desktop framing.
                      </p>
                    </div>
                    <label
                      className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-medium transition-colors ${
                        data.heroSlides.length >= LIMITS.MAX_HERO_SLIDES
                          ? 'bg-[#E5E5E1] text-[#8C8C84] cursor-not-allowed'
                          : 'bg-[#181816] text-white hover:bg-[#2B2B27] cursor-pointer'
                      }`}
                    >
                      <Plus className="w-3.5 h-3.5 text-[#D9BA77]" />
                      Add Slide
                      <input
                        type="file"
                        accept="image/*"
                        disabled={data.heroSlides.length >= LIMITS.MAX_HERO_SLIDES}
                        className="hidden"
                        onChange={(e) => handleAddHeroSlide(e.currentTarget)}
                      />
                    </label>
                  </div>

                  <div className="space-y-4">
                    {data.heroSlides.map((slide, idx) => (
                      <div
                        key={slide.id}
                        className="grid sm:grid-cols-12 gap-4 p-4 rounded-xl bg-[#FAFAF8] border border-[#E8E8E4]"
                      >
                        <div className="sm:col-span-4 space-y-2.5">
                          <div className="aspect-video rounded-lg overflow-hidden bg-[#181816]">
                            <img
                              src={slide.imageUrl}
                              alt={`Slide ${idx + 1}`}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <label className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E2E2DE] bg-white text-xs font-medium text-[#3A3A35] hover:bg-[#F4F4F2] cursor-pointer">
                            <Upload className="w-3 h-3" /> Replace Image
                            <input
                              type="file"
                              accept="image/*"
                              className="hidden"
                              onChange={(e) => handleReplaceHeroImage(slide.id, e.currentTarget)}
                            />
                          </label>
                        </div>
                        <div className="sm:col-span-8 space-y-3">
                          <div className="flex items-center justify-between">
                            <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#A6863E]">
                              Slide {idx + 1}
                            </span>
                            {data.heroSlides.length > 1 && (
                              <button
                                onClick={() =>
                                  onUpdateData((p) => ({
                                    ...p,
                                    heroSlides: p.heroSlides.filter((s) => s.id !== slide.id),
                                  }))
                                }
                                className="inline-flex items-center gap-1 text-xs font-medium text-[#B91C1C] hover:underline cursor-pointer"
                              >
                                <Trash2 className="w-3.5 h-3.5" /> Remove
                              </button>
                            )}
                          </div>
                          <div>
                            <label className={labelClass}>Image URL</label>
                            <input
                              type="url"
                              value={slide.imageUrl}
                              onChange={(e) =>
                                onUpdateData((p) => ({
                                  ...p,
                                  heroSlides: p.heroSlides.map((s) =>
                                    s.id === slide.id ? { ...s, imageUrl: e.target.value } : s
                                  ),
                                }))
                              }
                              className={inputClass}
                            />
                          </div>
                          <div>
                            <label className={labelClass}>Eyebrow</label>
                            <input
                              type="text"
                              value={slide.eyebrow}
                              onChange={(e) =>
                                onUpdateData((p) => ({
                                  ...p,
                                  heroSlides: p.heroSlides.map((s) =>
                                    s.id === slide.id ? { ...s, eyebrow: e.target.value } : s
                                  ),
                                }))
                              }
                              className={inputClass}
                            />
                          </div>
                          <div>
                            <label className={labelClass}>Headline</label>
                            <textarea
                              rows={2}
                              value={slide.headline}
                              onChange={(e) =>
                                onUpdateData((p) => ({
                                  ...p,
                                  heroSlides: p.heroSlides.map((s) =>
                                    s.id === slide.id ? { ...s, headline: e.target.value } : s
                                  ),
                                }))
                              }
                              className={inputClass}
                            />
                          </div>
                          <div>
                            <label className={labelClass}>Subtitle</label>
                            <input
                              type="text"
                              value={slide.subtext}
                              onChange={(e) =>
                                onUpdateData((p) => ({
                                  ...p,
                                  heroSlides: p.heroSlides.map((s) =>
                                    s.id === slide.id ? { ...s, subtext: e.target.value } : s
                                  ),
                                }))
                              }
                              className={inputClass}
                            />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              </div>
            )}

            {/* WEDDING & PRE/POST CLIENTS GRID */}
            {(tab === 'weddings' || tab === 'prepost') && !editingAlbum && (
              <div className="space-y-6">
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <h1 className="text-2xl font-semibold tracking-tight text-[#181816]">
                      {tab === 'weddings' ? 'Wedding Clients' : 'Pre & Post Wedding Clients'}
                    </h1>
                    <p className="text-sm text-[#6E6E66] mt-0.5">
                      {activeAlbums.length} client album(s) — click any card to edit details and upload photos.
                    </p>
                  </div>
                  <button
                    onClick={() => handleCreateClient(activeCategoryKey)}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#181816] text-white text-xs font-medium hover:bg-[#2B2B27] transition-colors cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5 text-[#D9BA77]" />
                    Add New Client
                  </button>
                </div>

                <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4">
                  {activeAlbums.map((album) => (
                    <div
                      key={album.id}
                      onClick={() => setEditingAlbumId(album.id)}
                      className="group bg-white rounded-xl border border-[#E5E5E1] overflow-hidden hover:border-[#A6863E] hover:shadow-md transition-all cursor-pointer flex flex-col"
                    >
                      <div className="aspect-[16/10] bg-[#181816] overflow-hidden">
                        <img
                          src={album.coverUrl}
                          alt={album.coupleName}
                          loading="lazy"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                      <div className="p-4 flex-1 flex flex-col justify-between">
                        <div>
                          <h3 className="text-sm font-semibold text-[#181816]">
                            {album.coupleName}
                          </h3>
                          <p className="text-xs text-[#78786F] mt-0.5 truncate">
                            {album.date} • {album.location}
                          </p>
                        </div>
                        <div className="flex items-center justify-between pt-3 mt-3 border-t border-[#EFEFEB]">
                          <span className="text-[11px] font-medium text-[#66665E]">
                            {album.photos.length} photo(s)
                          </span>
                          <span className="text-[11px] font-semibold text-[#A6863E] inline-flex items-center gap-1">
                            Edit <ChevronRight className="w-3 h-3" />
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* CLIENT DETAIL EDITOR */}
            {(tab === 'weddings' || tab === 'prepost') && editingAlbum && (
              <div className="space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => setEditingAlbumId(null)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-[#E2E2DE] text-xs font-medium text-[#3A3A35] hover:bg-[#F4F4F2] cursor-pointer"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" /> All Clients
                    </button>
                    <h1 className="text-xl font-semibold text-[#181816]">
                      {editingAlbum.coupleName}
                    </h1>
                  </div>
                  <button
                    onClick={() => {
                      if (window.confirm(`Delete "${editingAlbum.coupleName}" album?`)) {
                        handleDeleteClient(editingAlbum.id);
                      }
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#FCA5A5] text-[#B91C1C] bg-white text-xs font-medium hover:bg-[#FEF2F2] cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" /> Delete Client
                  </button>
                </div>

                {/* Details Form */}
                <section className="bg-white rounded-xl border border-[#E5E5E1] p-6 space-y-4">
                  <h2 className="text-sm font-semibold text-[#181816]">Client Details</h2>
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    <div>
                      <label className={labelClass}>Couple Name</label>
                      <input
                        type="text"
                        value={editingAlbum.coupleName}
                        onChange={(e) =>
                          onUpdateData((p) => ({
                            ...p,
                            albums: p.albums.map((a) =>
                              a.id === editingAlbum.id ? { ...a, coupleName: e.target.value } : a
                            ),
                          }))
                        }
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className={labelClass}>Category</label>
                      <select
                        value={editingAlbum.category}
                        onChange={(e) => {
                          const nextCat = e.target.value as 'wedding-photography' | 'pre-post-wedding';
                          onUpdateData((p) => ({
                            ...p,
                            albums: p.albums.map((a) =>
                              a.id === editingAlbum.id ? { ...a, category: nextCat } : a
                            ),
                          }));
                          setTab(nextCat === 'wedding-photography' ? 'weddings' : 'prepost');
                          flash('ok', `Moved album to ${nextCat === 'wedding-photography' ? 'Weddings' : 'Pre & Post Wedding'}.`);
                        }}
                        className={inputClass}
                      >
                        <option value="wedding-photography">Wedding Photography</option>
                        <option value="pre-post-wedding">Pre &amp; Post Wedding</option>
                      </select>
                    </div>
                    <div>
                      <label className={labelClass}>Date</label>
                      <input
                        type="text"
                        value={editingAlbum.date}
                        onChange={(e) =>
                          onUpdateData((p) => ({
                            ...p,
                            albums: p.albums.map((a) =>
                              a.id === editingAlbum.id ? { ...a, date: e.target.value } : a
                            ),
                          }))
                        }
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className={labelClass}>Place / Location</label>
                      <input
                        type="text"
                        value={editingAlbum.location}
                        onChange={(e) =>
                          onUpdateData((p) => ({
                            ...p,
                            albums: p.albums.map((a) =>
                              a.id === editingAlbum.id ? { ...a, location: e.target.value } : a
                            ),
                          }))
                        }
                        className={inputClass}
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className={labelClass}>Event Details / Title</label>
                      <input
                        type="text"
                        value={editingAlbum.eventTitle}
                        onChange={(e) =>
                          onUpdateData((p) => ({
                            ...p,
                            albums: p.albums.map((a) =>
                              a.id === editingAlbum.id ? { ...a, eventTitle: e.target.value } : a
                            ),
                          }))
                        }
                        className={inputClass}
                      />
                    </div>
                  </div>
                  <div>
                    <label className={labelClass}>Description (Optional)</label>
                    <textarea
                      rows={2}
                      value={editingAlbum.description}
                      onChange={(e) =>
                        onUpdateData((p) => ({
                          ...p,
                          albums: p.albums.map((a) =>
                            a.id === editingAlbum.id ? { ...a, description: e.target.value } : a
                          ),
                        }))
                      }
                      className={inputClass}
                    />
                  </div>
                </section>

                {/* Photos Upload Section */}
                <section className="bg-white rounded-xl border border-[#E5E5E1] p-6 space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h2 className="text-sm font-semibold text-[#181816]">
                        Album Photos ({editingAlbum.photos.length})
                      </h2>
                      <p className="text-xs text-[#78786F] mt-0.5">
                        {isCloudinaryConfigured
                          ? 'Uploads directly to Cloudinary. Star sets the cover photo.'
                          : 'Local preview mode active. Star sets the cover photo.'}
                      </p>
                    </div>
                    <label className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#181816] text-white text-xs font-medium hover:bg-[#2B2B27] cursor-pointer">
                      <Upload className="w-3.5 h-3.5 text-[#D9BA77]" />
                      Upload Photos
                      <input
                        type="file"
                        accept="image/*"
                        multiple
                        className="hidden"
                        onChange={(e) =>
                          handleAlbumPhotoUpload(
                            editingAlbum.id,
                            editingAlbum.category,
                            e.currentTarget
                          )
                        }
                      />
                    </label>
                  </div>

                  {/* Paste Photo URL */}
                  <div className="flex gap-2">
                    <input
                      type="url"
                      value={urlDraft[`album-${editingAlbum.id}`] ?? ''}
                      onChange={(e) =>
                        setUrlDraft((d) => ({ ...d, [`album-${editingAlbum.id}`]: e.target.value }))
                      }
                      placeholder="Or paste an image URL (https://res.cloudinary.com/...)"
                      className={inputClass}
                    />
                    <button
                      type="button"
                      onClick={() => handleAddAlbumPhotoByUrl(editingAlbum.id)}
                      className="shrink-0 inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-[#E2E2DE] bg-[#FAFAF8] text-xs font-medium text-[#181816] hover:bg-[#EFEFEB] cursor-pointer"
                    >
                      <Link2 className="w-3.5 h-3.5" /> Add URL
                    </button>
                  </div>

                  {editingAlbum.photos.length === 0 ? (
                    <div className="py-12 rounded-xl border border-dashed border-[#D6D6D0] text-center text-xs text-[#78786F]">
                      No photos yet. Click <strong>Upload Photos</strong> or paste a URL above.
                    </div>
                  ) : (
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                      {editingAlbum.photos.map((photo) => {
                        const isCover = editingAlbum.coverUrl === photo.url;
                        return (
                          <div
                            key={photo.id}
                            className={`space-y-1.5 rounded-lg p-1.5 bg-[#FAFAF8] border ${
                              isCover ? 'border-[#A6863E] ring-1 ring-[#A6863E]' : 'border-[#E8E8E4]'
                            }`}
                          >
                            <div className="relative aspect-square rounded-md overflow-hidden bg-[#181816]">
                              <img
                                src={photo.url}
                                alt={photo.caption || ''}
                                loading="lazy"
                                className="w-full h-full object-cover"
                              />
                              <div className="absolute top-1.5 right-1.5 flex items-center gap-1">
                                <button
                                  onClick={() => {
                                    onUpdateData((p) => ({
                                      ...p,
                                      albums: p.albums.map((a) =>
                                        a.id === editingAlbum.id ? { ...a, coverUrl: photo.url } : a
                                      ),
                                    }));
                                    flash('ok', 'Cover photo updated.');
                                  }}
                                  title="Set as cover"
                                  className={`p-1.5 rounded-md transition-colors cursor-pointer ${
                                    isCover
                                      ? 'bg-[#D9BA77] text-[#181816]'
                                      : 'bg-black/65 text-white hover:bg-[#D9BA77] hover:text-[#181816]'
                                  }`}
                                >
                                  <Star className="w-3 h-3" />
                                </button>
                                <button
                                  onClick={() => handleDeleteAlbumPhoto(editingAlbum.id, photo.id)}
                                  title="Delete photo"
                                  className="p-1.5 rounded-md bg-black/65 text-white hover:bg-[#B91C1C] transition-colors cursor-pointer"
                                >
                                  <Trash2 className="w-3 h-3" />
                                </button>
                              </div>
                            </div>
                            <input
                              type="text"
                              value={photo.caption ?? ''}
                              onChange={(e) =>
                                onUpdateData((p) => ({
                                  ...p,
                                  albums: p.albums.map((a) =>
                                    a.id === editingAlbum.id
                                      ? {
                                          ...a,
                                          photos: a.photos.map((ph) =>
                                            ph.id === photo.id ? { ...ph, caption: e.target.value } : ph
                                          ),
                                        }
                                      : a
                                  ),
                                }))
                              }
                              placeholder="Caption..."
                              className="w-full px-2 py-1 rounded bg-white border border-[#E8E8E4] text-[11px] text-[#3A3A35] focus:outline-none focus:border-[#A6863E]"
                            />
                          </div>
                        );
                      })}
                    </div>
                  )}
                </section>
              </div>
            )}

            {/* WEDDING FILMS */}
            {tab === 'films' && (
              <div className="space-y-6">
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <h1 className="text-2xl font-semibold tracking-tight text-[#181816]">
                      Wedding Films
                    </h1>
                    <p className="text-sm text-[#6E6E66] mt-0.5">
                      {data.films.length} film(s) • Upload to Cloudinary or paste a direct MP4/WebM URL.
                    </p>
                  </div>
                  <button
                    onClick={handleAddFilm}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#181816] text-white text-xs font-medium hover:bg-[#2B2B27] cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5 text-[#D9BA77]" />
                    Add Film
                  </button>
                </div>

                <div className="space-y-4">
                  {data.films.map((film) => (
                    <div
                      key={film.id}
                      className="bg-white rounded-xl border border-[#E5E5E1] p-5 grid sm:grid-cols-12 gap-5"
                    >
                      <div className="sm:col-span-4 space-y-2.5">
                        <div className="aspect-video rounded-lg overflow-hidden bg-[#181816]">
                          <img
                            src={film.thumbnailUrl}
                            alt={film.title}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <label className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E2E2DE] text-xs font-medium text-[#3A3A35] hover:bg-[#F4F4F2] cursor-pointer">
                          <Upload className="w-3 h-3" /> Change Thumbnail
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={(e) => handleFilmThumbUpload(film.id, e.currentTarget)}
                          />
                        </label>
                        <input
                          type="url"
                          value={film.thumbnailUrl}
                          onChange={(e) =>
                            onUpdateData((p) => ({
                              ...p,
                              films: p.films.map((f) =>
                                f.id === film.id ? { ...f, thumbnailUrl: e.target.value } : f
                              ),
                            }))
                          }
                          placeholder="Thumbnail URL..."
                          className={inputClass}
                        />
                      </div>

                      <div className="sm:col-span-8 space-y-3">
                        <div className="flex items-start justify-between gap-2">
                          <div className="grid sm:grid-cols-2 gap-3 flex-1">
                            <div>
                              <label className={labelClass}>Film Title</label>
                              <input
                                type="text"
                                value={film.title}
                                onChange={(e) =>
                                  onUpdateData((p) => ({
                                    ...p,
                                    films: p.films.map((f) =>
                                      f.id === film.id ? { ...f, title: e.target.value } : f
                                    ),
                                  }))
                                }
                                className={inputClass}
                              />
                            </div>
                            <div>
                              <label className={labelClass}>Couple Name</label>
                              <input
                                type="text"
                                value={film.coupleName}
                                onChange={(e) =>
                                  onUpdateData((p) => ({
                                    ...p,
                                    films: p.films.map((f) =>
                                      f.id === film.id ? { ...f, coupleName: e.target.value } : f
                                    ),
                                  }))
                                }
                                className={inputClass}
                              />
                            </div>
                          </div>
                          <button
                            onClick={() => {
                              onUpdateData((p) => ({
                                ...p,
                                films: p.films.filter((f) => f.id !== film.id),
                              }));
                              flash('ok', 'Film removed.');
                            }}
                            title="Delete film"
                            className="mt-6 p-2 rounded-lg text-[#B91C1C] hover:bg-[#FEF2F2] cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>

                        <div className="grid sm:grid-cols-2 gap-3">
                          <div>
                            <label className={labelClass}>Location</label>
                            <input
                              type="text"
                              value={film.location}
                              onChange={(e) =>
                                onUpdateData((p) => ({
                                  ...p,
                                  films: p.films.map((f) =>
                                    f.id === film.id ? { ...f, location: e.target.value } : f
                                  ),
                                }))
                              }
                              className={inputClass}
                            />
                          </div>
                          <div>
                            <label className={labelClass}>Duration</label>
                            <input
                              type="text"
                              value={film.duration}
                              onChange={(e) =>
                                onUpdateData((p) => ({
                                  ...p,
                                  films: p.films.map((f) =>
                                    f.id === film.id ? { ...f, duration: e.target.value } : f
                                  ),
                                }))
                              }
                              className={inputClass}
                            />
                          </div>
                        </div>

                        <div>
                          <label className={labelClass}>Description</label>
                          <textarea
                            rows={2}
                            value={film.description}
                            onChange={(e) =>
                              onUpdateData((p) => ({
                                ...p,
                                films: p.films.map((f) =>
                                  f.id === film.id ? { ...f, description: e.target.value } : f
                                ),
                              }))
                            }
                            className={inputClass}
                          />
                        </div>

                        <div>
                          <label className={labelClass}>Hosted Video URL (MP4 / WebM / Cloudinary)</label>
                          <input
                            type="url"
                            value={film.videoUrl}
                            onChange={(e) =>
                              onUpdateData((p) => ({
                                ...p,
                                films: p.films.map((f) =>
                                  f.id === film.id ? { ...f, videoUrl: e.target.value } : f
                                ),
                              }))
                            }
                            placeholder="https://res.cloudinary.com/.../wedding-film.mp4"
                            className={inputClass}
                          />
                        </div>

                        <div className="flex flex-wrap items-center gap-3 pt-1">
                          <label className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#181816] text-white text-xs font-medium hover:bg-[#2B2B27] cursor-pointer">
                            <Upload className="w-3.5 h-3.5 text-[#D9BA77]" />
                            {film.videoUrl ? 'Replace Video' : 'Upload Video File'}
                            <input
                              type="file"
                              accept="video/*"
                              className="hidden"
                              onChange={(e) => handleFilmUpload(film.id, e.currentTarget)}
                            />
                          </label>
                          {film.videoUrl && (
                            <button
                              onClick={() =>
                                onUpdateData((p) => ({
                                  ...p,
                                  films: p.films.map((f) =>
                                    f.id === film.id ? { ...f, videoUrl: '', sizeMB: 0 } : f
                                  ),
                                }))
                              }
                              className="text-xs font-medium text-[#B91C1C] hover:underline cursor-pointer"
                            >
                              Clear video
                            </button>
                          )}
                          <span className="text-xs text-[#78786F]">
                            {film.videoUrl
                              ? film.videoUrl.startsWith('blob:')
                                ? `Session preview (${film.sizeMB.toFixed(1)} MB) — add Cloudinary to persist`
                                : `Video attached${film.sizeMB > 0 ? ` (${film.sizeMB.toFixed(1)} MB)` : ''}`
                              : 'No video attached yet'}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* NEWBORN & MATERNITY */}
            {(tab === 'newborn' || tab === 'maternity') && (() => {
              const key = tab === 'newborn' ? 'newbornGallery' : 'maternityGallery';
              const items = data[key];
              return (
                <div className="space-y-6">
                  <div className="flex flex-wrap items-end justify-between gap-4">
                    <div>
                      <h1 className="text-2xl font-semibold tracking-tight text-[#181816] capitalize">
                        {tab} Gallery
                      </h1>
                      <p className="text-sm text-[#6E6E66] mt-0.5">
                        {items.length} photo(s) — connected directly to the {tab} portfolio tab.
                      </p>
                    </div>
                    <label className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#181816] text-white text-xs font-medium hover:bg-[#2B2B27] cursor-pointer">
                      <Upload className="w-3.5 h-3.5 text-[#D9BA77]" />
                      Upload Photos
                      <input
                        type="file"
                        accept="image/*"
                        multiple
                        className="hidden"
                        onChange={(e) => handleCollageUpload(key, e.currentTarget)}
                      />
                    </label>
                  </div>

                  {/* Paste Photo URL */}
                  <div className="bg-white rounded-xl border border-[#E5E5E1] p-4 flex gap-2">
                    <input
                      type="url"
                      value={urlDraft[key] ?? ''}
                      onChange={(e) => setUrlDraft((d) => ({ ...d, [key]: e.target.value }))}
                      placeholder={`Or paste a ${tab} image URL (https://res.cloudinary.com/...)`}
                      className={inputClass}
                    />
                    <button
                      type="button"
                      onClick={() => handleAddCollageByUrl(key)}
                      className="shrink-0 inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-[#E2E2DE] bg-[#FAFAF8] text-xs font-medium text-[#181816] hover:bg-[#EFEFEB] cursor-pointer"
                    >
                      <Link2 className="w-3.5 h-3.5" /> Add URL
                    </button>
                  </div>

                  <div className="bg-white rounded-xl border border-[#E5E5E1] p-5">
                    {items.length === 0 ? (
                      <div className="py-12 text-center text-xs text-[#78786F]">
                        No photos uploaded yet.
                      </div>
                    ) : (
                      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
                        {items.map((photo) => (
                          <div
                            key={photo.id}
                            className="space-y-1.5 rounded-lg p-1.5 bg-[#FAFAF8] border border-[#E8E8E4]"
                          >
                            <div className="relative aspect-square rounded-md overflow-hidden bg-[#181816]">
                              <img
                                src={photo.url}
                                alt={photo.caption || ''}
                                loading="lazy"
                                className="w-full h-full object-cover"
                              />
                              <button
                                onClick={() =>
                                  onUpdateData((p) => ({
                                    ...p,
                                    [key]: p[key].filter((x) => x.id !== photo.id),
                                  }))
                                }
                                title="Delete photo"
                                className="absolute top-1.5 right-1.5 p-1.5 rounded-md bg-black/65 text-white hover:bg-[#B91C1C] transition-colors cursor-pointer"
                              >
                                <Trash2 className="w-3 h-3" />
                              </button>
                            </div>
                            <input
                              type="text"
                              value={photo.caption ?? ''}
                              onChange={(e) =>
                                onUpdateData((p) => ({
                                  ...p,
                                  [key]: p[key].map((x) =>
                                    x.id === photo.id ? { ...x, caption: e.target.value } : x
                                  ),
                                }))
                              }
                              placeholder="Caption..."
                              className="w-full px-2 py-1 rounded bg-white border border-[#E8E8E4] text-[11px] text-[#3A3A35] focus:outline-none focus:border-[#A6863E]"
                            />
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              );
            })()}

            {/* ABOUT, OFFERS & TESTIMONIALS */}
            {tab === 'about' && (
              <div className="space-y-6">
                <div>
                  <h1 className="text-2xl font-semibold tracking-tight text-[#181816]">
                    About, Offers &amp; Reviews
                  </h1>
                  <p className="text-sm text-[#6E6E66] mt-0.5">
                    Updates Homepage, About Page, and Offers Page together.
                  </p>
                </div>

                {/* About Section */}
                <section className="bg-white rounded-xl border border-[#E5E5E1] p-6 space-y-4">
                  <h2 className="text-sm font-semibold text-[#181816]">About Content</h2>
                  <div className="grid sm:grid-cols-12 gap-5">
                    <div className="sm:col-span-4 space-y-2.5">
                      <div className="aspect-[4/3] rounded-lg overflow-hidden bg-[#181816]">
                        <img
                          src={data.about.imageUrl}
                          alt="Sundar — Founder portrait"
                          className="w-full h-full object-cover object-[center_59%]"
                        />
                      </div>
                      <label className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border border-[#E2E2DE] text-xs font-medium text-[#3A3A35] hover:bg-[#F4F4F2] cursor-pointer">
                        <Upload className="w-3.5 h-3.5" /> Change Portrait
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={async (e) => {
                            const file = e.currentTarget.files?.[0];
                            e.currentTarget.value = '';
                            if (!file) return;
                            const res = await uploadSingle(
                              file,
                              'jiru-photography/about',
                              'image'
                            );
                            if (!res) return;
                            onUpdateData((p) => ({
                              ...p,
                              about: { ...p.about, imageUrl: res.url },
                            }));
                            flash('ok', 'About portrait updated.');
                          }}
                        />
                      </label>
                    </div>
                    <div className="sm:col-span-8 space-y-3">
                      <div>
                        <label className={labelClass}>Eyebrow</label>
                        <input
                          type="text"
                          value={data.about.eyebrow}
                          onChange={(e) =>
                            onUpdateData((p) => ({
                              ...p,
                              about: { ...p.about, eyebrow: e.target.value },
                            }))
                          }
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label className={labelClass}>Headline</label>
                        <input
                          type="text"
                          value={data.about.headline}
                          onChange={(e) =>
                            onUpdateData((p) => ({
                              ...p,
                              about: { ...p.about, headline: e.target.value },
                            }))
                          }
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label className={labelClass}>Description</label>
                        <textarea
                          rows={4}
                          value={data.about.description}
                          onChange={(e) =>
                            onUpdateData((p) => ({
                              ...p,
                              about: { ...p.about, description: e.target.value },
                            }))
                          }
                          className={inputClass}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Stats Row */}
                  <div className="pt-4 border-t border-[#EFEFEB]">
                    <label className={labelClass}>Studio Milestones / Stats (3)</label>
                    <div className="grid sm:grid-cols-3 gap-3">
                      {data.about.stats.map((stat, idx) => (
                        <div key={idx} className="p-3 rounded-lg bg-[#FAFAF8] border border-[#E8E8E4] space-y-2">
                          <input
                            type="text"
                            value={stat.value}
                            onChange={(e) =>
                              onUpdateData((p) => ({
                                ...p,
                                about: {
                                  ...p.about,
                                  stats: p.about.stats.map((s, i) =>
                                    i === idx ? { ...s, value: e.target.value } : s
                                  ),
                                },
                              }))
                            }
                            placeholder="Value (e.g. Since 2007)"
                            className={inputClass}
                          />
                          <input
                            type="text"
                            value={stat.label}
                            onChange={(e) =>
                              onUpdateData((p) => ({
                                ...p,
                                about: {
                                  ...p.about,
                                  stats: p.about.stats.map((s, i) =>
                                    i === idx ? { ...s, label: e.target.value } : s
                                  ),
                                },
                              }))
                            }
                            placeholder="Label"
                            className={inputClass}
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                </section>

                {/* Featured Offers */}
                <section className="bg-white rounded-xl border border-[#E5E5E1] p-6 space-y-4">
                  <h2 className="text-sm font-semibold text-[#181816]">Featured Offers (3)</h2>
                  <div className="space-y-4">
                    {data.packages.map((pkg) => (
                      <div
                        key={pkg.id}
                        className="p-4 rounded-xl bg-[#FAFAF8] border border-[#E8E8E4] space-y-3"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-semibold text-[#181816]">{pkg.name}</span>
                          <label className="inline-flex items-center gap-2 text-xs text-[#44443E] cursor-pointer">
                            <input
                              type="checkbox"
                              checked={Boolean(pkg.featured)}
                              onChange={() =>
                                onUpdateData((p) => ({
                                  ...p,
                                  packages: p.packages.map((x) => ({
                                    ...x,
                                    featured: x.id === pkg.id,
                                  })),
                                }))
                              }
                            />
                            Highlight as Most Popular
                          </label>
                        </div>
                        <div className="grid sm:grid-cols-3 gap-3">
                          <div>
                            <label className={labelClass}>Offer Name</label>
                            <input
                              type="text"
                              value={pkg.name}
                              onChange={(e) =>
                                onUpdateData((p) => ({
                                  ...p,
                                  packages: p.packages.map((x) =>
                                    x.id === pkg.id ? { ...x, name: e.target.value } : x
                                  ),
                                }))
                              }
                              className={inputClass}
                            />
                          </div>
                          <div>
                            <label className={labelClass}>Starting Price</label>
                            <input
                              type="text"
                              value={pkg.price}
                              onChange={(e) =>
                                onUpdateData((p) => ({
                                  ...p,
                                  packages: p.packages.map((x) =>
                                    x.id === pkg.id ? { ...x, price: e.target.value } : x
                                  ),
                                }))
                              }
                              className={inputClass}
                            />
                          </div>
                          <div>
                            <label className={labelClass}>Tagline</label>
                            <input
                              type="text"
                              value={pkg.tagline}
                              onChange={(e) =>
                                onUpdateData((p) => ({
                                  ...p,
                                  packages: p.packages.map((x) =>
                                    x.id === pkg.id ? { ...x, tagline: e.target.value } : x
                                  ),
                                }))
                              }
                              className={inputClass}
                            />
                          </div>
                        </div>
                        <div>
                          <label className={labelClass}>
                            Offer Details (one line per bullet)
                          </label>
                          <textarea
                            rows={4}
                            value={pkg.features.join('\n')}
                            onChange={(e) =>
                              onUpdateData((p) => ({
                                ...p,
                                packages: p.packages.map((x) =>
                                  x.id === pkg.id
                                    ? { ...x, features: e.target.value.split('\n') }
                                    : x
                                ),
                              }))
                            }
                            className={inputClass}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </section>

                {/* Testimonials */}
                <section className="bg-white rounded-xl border border-[#E5E5E1] p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <h2 className="text-sm font-semibold text-[#181816] flex items-center gap-2">
                      <MessageSquareQuote className="w-4 h-4 text-[#A6863E]" />
                      Client Testimonials ({data.testimonials.length})
                    </h2>
                    <button
                      onClick={() =>
                        onUpdateData((p) => ({
                          ...p,
                          testimonials: [
                            ...p.testimonials,
                            {
                              id: `test-${Date.now()}`,
                              couple: 'New Couple',
                              location: 'Madurai',
                              quote: '“Thank you for capturing our special day beautifully!”',
                              avatarUrl: data.albums[0]?.coverUrl || '/images/about-photographer.jpg',
                              rating: 5,
                            },
                          ],
                        }))
                      }
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#181816] text-white text-xs font-medium cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5 text-[#D9BA77]" /> Add Review
                    </button>
                  </div>
                  <div className="space-y-3">
                    {data.testimonials.map((t) => (
                      <div
                        key={t.id}
                        className="p-4 rounded-xl bg-[#FAFAF8] border border-[#E8E8E4] space-y-3"
                      >
                        <div className="grid sm:grid-cols-3 gap-3">
                          <input
                            type="text"
                            value={t.couple}
                            onChange={(e) =>
                              onUpdateData((p) => ({
                                ...p,
                                testimonials: p.testimonials.map((x) =>
                                  x.id === t.id ? { ...x, couple: e.target.value } : x
                                ),
                              }))
                            }
                            placeholder="Couple Name"
                            className={inputClass}
                          />
                          <input
                            type="text"
                            value={t.location}
                            onChange={(e) =>
                              onUpdateData((p) => ({
                                ...p,
                                testimonials: p.testimonials.map((x) =>
                                  x.id === t.id ? { ...x, location: e.target.value } : x
                                ),
                              }))
                            }
                            placeholder="Location"
                            className={inputClass}
                          />
                          <div className="flex items-center gap-2">
                            <input
                              type="url"
                              value={t.avatarUrl}
                              onChange={(e) =>
                                onUpdateData((p) => ({
                                  ...p,
                                  testimonials: p.testimonials.map((x) =>
                                    x.id === t.id ? { ...x, avatarUrl: e.target.value } : x
                                  ),
                                }))
                              }
                              placeholder="Avatar URL"
                              className={inputClass}
                            />
                            <button
                              onClick={() =>
                                onUpdateData((p) => ({
                                  ...p,
                                  testimonials: p.testimonials.filter((x) => x.id !== t.id),
                                }))
                              }
                              className="p-2 rounded-lg text-[#B91C1C] hover:bg-[#FEF2F2] cursor-pointer shrink-0"
                              title="Delete review"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                        <textarea
                          rows={2}
                          value={t.quote}
                          onChange={(e) =>
                            onUpdateData((p) => ({
                              ...p,
                              testimonials: p.testimonials.map((x) =>
                                x.id === t.id ? { ...x, quote: e.target.value } : x
                              ),
                            }))
                          }
                          placeholder="Review quote..."
                          className={inputClass}
                        />
                      </div>
                    ))}
                  </div>
                </section>
              </div>
            )}

            {/* CONTACT & WHATSAPP */}
            {tab === 'contact' && (
              <div className="space-y-6">
                <div>
                  <h1 className="text-2xl font-semibold tracking-tight text-[#181816]">
                    Contact &amp; WhatsApp
                  </h1>
                  <p className="text-sm text-[#6E6E66] mt-0.5">
                    Connected to Home, Contact Page, Footer, and WhatsApp Booking Modal.
                  </p>
                </div>

                <section className="bg-white rounded-xl border border-[#E5E5E1] p-6">
                  <div className="grid sm:grid-cols-2 gap-4">
                    {(
                      [
                        ['studioName', 'Studio Name'],
                        ['phone', 'Call Phone Number'],
                        ['whatsapp', 'WhatsApp Number (with country code)'],
                        ['email', 'Email Address'],
                        ['instagramHandle', 'Instagram Handle'],
                        ['instagramUrl', 'Instagram Profile URL'],
                        ['websiteUrl', 'Google Maps / Website URL'],
                        ['address', 'Studio Address'],
                      ] as const
                    ).map(([field, label]) => (
                      <div key={field}>
                        <label className={labelClass}>{label}</label>
                        <input
                          type="text"
                          value={data.contact[field]}
                          onChange={(e) =>
                            onUpdateData((p) => ({
                              ...p,
                              contact: { ...p.contact, [field]: e.target.value },
                            }))
                          }
                          className={inputClass}
                        />
                      </div>
                    ))}
                  </div>
                </section>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
