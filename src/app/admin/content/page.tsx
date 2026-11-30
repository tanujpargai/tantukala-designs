'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import {
  Save,
  Check,
  Plus,
  Trash2,
  Edit2,
  Image as ImageIcon,
  Film,
  Home,
  Users,
  Compass,
  Sparkles,
  BookOpen,
  HelpCircle,
  X,
} from 'lucide-react';
import { store } from '@/lib/store';
import {
  HomepageContent,
  ArtisanStory,
  CraftDiscipline,
  CraftProcessStep,
  PatternArchiveItem,
  JournalPost,
  StoryPageContent,
  FAQItem,
  Category,
} from '@/types';
import {
  initialHomepageContent,
  initialStoryContent,
} from '@/lib/data/initialData';
import { MediaPickerModal } from '@/components/admin/MediaPickerModal';

type CMSTab = 'homepage' | 'artisans' | 'crafts' | 'patterns' | 'journal' | 'story';

export default function AdminContentPage() {
  const [activeTab, setActiveTab] = useState<CMSTab>('homepage');
  const [savedNotice, setSavedNotice] = useState<string | null>(null);

  // State for all CMS collections
  const [homepage, setHomepage] = useState<HomepageContent>(initialHomepageContent);
  const [artisans, setArtisans] = useState<ArtisanStory[]>([]);
  const [craftDisciplines, setCraftDisciplines] = useState<CraftDiscipline[]>([]);
  const [craftSteps, setCraftSteps] = useState<CraftProcessStep[]>([]);
  const [patterns, setPatterns] = useState<PatternArchiveItem[]>([]);
  const [journalPosts, setJournalPosts] = useState<JournalPost[]>([]);
  const [story, setStory] = useState<StoryPageContent>(initialStoryContent);
  const [faqs, setFaqs] = useState<FAQItem[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);

  // Media Picker Modal
  const [pickerOpen, setPickerOpen] = useState(false);
  const [pickerMode, setPickerMode] = useState<'photo' | 'video'>('photo');
  const [pickerCallback, setPickerCallback] = useState<(url: string) => void>(() => {});

  // Artisan Modal State
  const [artisanModalOpen, setArtisanModalOpen] = useState(false);
  const [editingArtisan, setEditingArtisan] = useState<ArtisanStory | null>(null);
  const [artisanForm, setArtisanForm] = useState({
    name: '',
    slug: '',
    craftSpecialty: '',
    villageRegion: 'Jitwarpur, Madhubani',
    state: 'Bihar',
    experienceYears: 20,
    bio: '',
    quote: '',
    portraitImage: '/media/p/saree-1.jpg',
    workshopImage: '/media/p/lotus-1.jpg',
    videoUrl: '/media/v/saree-painting.mp4',
    isFeatured: true,
    sortOrder: 1,
  });

  // Journal Modal State
  const [journalModalOpen, setJournalModalOpen] = useState(false);
  const [editingPost, setEditingPost] = useState<JournalPost | null>(null);
  const [postForm, setPostForm] = useState({
    title: '',
    slug: '',
    category: 'Craft Heritage',
    author: 'Tantukala Curatorial',
    readingTime: '6 min read',
    excerpt: '',
    content: '',
    coverImage: '/media/p/tracing-1.jpg',
    isPublished: true,
  });

  const syncAll = () => {
    setHomepage(store.getHomepageContent());
    setArtisans(store.getArtisans());
    setCraftDisciplines(store.getCraftDisciplines());
    setCraftSteps(store.getCraftSteps());
    setPatterns(store.getPatternArchive());
    setJournalPosts(store.getJournalPosts());
    setStory(store.getStoryContent());
    setFaqs(store.getFaqs());
    setCategories(store.getCategories());
  };

  useEffect(() => {
    syncAll();
  }, []);

  const flashSaved = (msg: string) => {
    setSavedNotice(msg);
    setTimeout(() => setSavedNotice(null), 2500);
  };

  const openPicker = (mode: 'photo' | 'video', cb: (url: string) => void) => {
    setPickerMode(mode);
    setPickerCallback(() => cb);
    setPickerOpen(true);
  };

  // ==========================================
  // TAB 1: HOMEPAGE HERO & SPOTLIGHT HANDLERS
  // ==========================================
  const handleSaveHomepage = (e: React.FormEvent) => {
    e.preventDefault();
    store.updateHomepageContent(homepage);
    flashSaved('Homepage Hero, Reels & Spotlight published live!');
  };

  const handleAddHeroReel = () => {
    setHomepage((prev) => ({
      ...prev,
      heroReels: [
        ...prev.heroReels,
        {
          id: `reel-${Date.now()}`,
          label: 'New Atelier Study',
          tag: 'Hand-Painted Tussar',
          video: '/media/v/bird-stole.mp4',
          poster: '/media/p/bird-stole-1.jpg',
          caption: 'Freehand Mithila brushwork on unbleached handloom silk.',
          href: '/shop',
        },
      ],
    }));
  };

  const handleRemoveHeroReel = (idx: number) => {
    if (homepage.heroReels.length <= 1) return;
    setHomepage((prev) => ({
      ...prev,
      heroReels: prev.heroReels.filter((_, i) => i !== idx),
    }));
  };

  // ==========================================
  // TAB 2: ARTISANS HANDLERS
  // ==========================================
  const handleOpenCreateArtisan = () => {
    setEditingArtisan(null);
    setArtisanForm({
      name: '',
      slug: '',
      craftSpecialty: 'Master Mithila Silk Painter',
      villageRegion: 'Jitwarpur Village, Madhubani',
      state: 'Bihar',
      experienceYears: 20,
      bio: '',
      quote: '',
      portraitImage: '/media/p/saree-1.jpg',
      workshopImage: '/media/p/lotus-1.jpg',
      videoUrl: '/media/v/saree-painting.mp4',
      isFeatured: true,
      sortOrder: artisans.length + 1,
    });
    setArtisanModalOpen(true);
  };

  const handleOpenEditArtisan = (art: ArtisanStory) => {
    setEditingArtisan(art);
    setArtisanForm({
      name: art.name,
      slug: art.slug,
      craftSpecialty: art.craftSpecialty,
      villageRegion: art.villageRegion,
      state: art.state,
      experienceYears: art.experienceYears,
      bio: art.bio,
      quote: art.quote,
      portraitImage: art.portraitImage,
      workshopImage: art.workshopImage || '/media/p/lotus-1.jpg',
      videoUrl: art.videoUrl || '',
      isFeatured: art.isFeatured,
      sortOrder: art.sortOrder,
    });
    setArtisanModalOpen(true);
  };

  const handleSaveArtisan = (e: React.FormEvent) => {
    e.preventDefault();
    const slug =
      artisanForm.slug.trim() ||
      artisanForm.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)+/g, '');

    const payload = {
      ...artisanForm,
      slug,
      experienceYears: Number(artisanForm.experienceYears),
      sortOrder: Number(artisanForm.sortOrder),
    };

    if (editingArtisan) {
      store.updateArtisan(editingArtisan.id, payload);
    } else {
      store.createArtisan(payload);
    }
    syncAll();
    setArtisanModalOpen(false);
    flashSaved('Artisan profile saved!');
  };

  // ==========================================
  // TAB 5: JOURNAL HANDLERS
  // ==========================================
  const handleOpenCreatePost = () => {
    setEditingPost(null);
    setPostForm({
      title: '',
      slug: '',
      category: 'Craft Heritage',
      author: 'Tantukala Curatorial',
      readingTime: '5 min read',
      excerpt: '',
      content: '',
      coverImage: '/media/p/tracing-1.jpg',
      isPublished: true,
    });
    setJournalModalOpen(true);
  };

  const handleOpenEditPost = (post: JournalPost) => {
    setEditingPost(post);
    setPostForm({
      title: post.title,
      slug: post.slug,
      category: post.category,
      author: post.author,
      readingTime: post.readingTime,
      excerpt: post.excerpt,
      content: post.content,
      coverImage: post.coverImage,
      isPublished: post.isPublished,
    });
    setJournalModalOpen(true);
  };

  const handleSavePost = (e: React.FormEvent) => {
    e.preventDefault();
    const slug =
      postForm.slug.trim() ||
      postForm.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)+/g, '');

    if (editingPost) {
      store.updateJournalPost(editingPost.id, { ...postForm, slug });
    } else {
      store.createJournalPost({ ...postForm, slug });
    }
    syncAll();
    setJournalModalOpen(false);
    flashSaved('Journal essay published!');
  };

  const tabs: { id: CMSTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'homepage', label: 'Homepage, Hero & Videos', icon: Home },
    { id: 'artisans', label: `Artisans (${artisans.length})`, icon: Users },
    { id: 'crafts', label: `Crafts & Process (${craftDisciplines.length})`, icon: Compass },
    { id: 'patterns', label: `Pattern Archive (${patterns.length})`, icon: Sparkles },
    { id: 'journal', label: `Journal Essays (${journalPosts.length})`, icon: BookOpen },
    { id: 'story', label: 'Our Story & FAQs', icon: HelpCircle },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs uppercase tracking-widest text-terracotta font-semibold">
            Visual No-Code Content Management System
          </span>
          <h1 className="font-serif text-2xl sm:text-3xl font-medium text-charcoal mt-1">
            Site Pages, Videos &amp; Editorial CMS
          </h1>
        </div>

        {savedNotice && (
          <div className="px-4 py-2.5 rounded-2xl bg-forest text-white text-xs font-semibold flex items-center space-x-2 shadow">
            <Check className="w-4 h-4" />
            <span>{savedNotice}</span>
          </div>
        )}
      </div>

      {/* CMS Module Switcher Tabs */}
      <div className="flex flex-wrap gap-2 bg-ivory-50 p-2 rounded-2xl border border-parchment text-xs">
        {tabs.map((t) => {
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              onClick={() => setActiveTab(t.id)}
              className={`px-4 py-2.5 rounded-xl font-semibold flex items-center space-x-2 transition-all ${
                activeTab === t.id
                  ? 'bg-brown text-ivory-50 shadow-xs'
                  : 'text-charcoal/70 hover:text-charcoal hover:bg-parchment/40'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{t.label}</span>
            </button>
          );
        })}
      </div>

      {/* ======================================================== */}
      {/* TAB 1: HOMEPAGE HERO, STUDY REELS & SPOTLIGHT EDITOR     */}
      {/* ======================================================== */}
      {activeTab === 'homepage' && (
        <form onSubmit={handleSaveHomepage} className="space-y-8 text-xs">
          {/* 1A: Hero Left Column Copy & Crest */}
          <div className="bg-ivory-50 rounded-3xl border border-parchment p-6 sm:p-8 shadow-craft space-y-5">
            <h2 className="font-serif text-xl font-medium text-charcoal border-b border-parchment pb-3">
              1. Homepage Hero Headline, Crest &amp; Call-To-Action Buttons
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-semibold text-charcoal mb-1">Top-Left Crest Eyebrow</label>
                <input
                  type="text"
                  value={homepage.crestTitle}
                  onChange={(e) => setHomepage({ ...homepage, crestTitle: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-white border border-parchment"
                />
              </div>
              <div>
                <label className="block font-semibold text-charcoal mb-1">Top-Left Crest Subtitle</label>
                <input
                  type="text"
                  value={homepage.crestSubtitle}
                  onChange={(e) => setHomepage({ ...homepage, crestSubtitle: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-white border border-parchment"
                />
              </div>
            </div>

            {/* 3 Circular Thumbnails */}
            <div>
              <label className="block font-semibold text-charcoal mb-1.5">
                3 Circular Preview Thumbnails (Top-Left Strip)
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {homepage.miniThumbnails.slice(0, 3).map((thumb, idx) => (
                  <div key={idx} className="flex items-center space-x-2 bg-white p-2 rounded-xl border border-parchment">
                    <div className="relative w-10 h-10 rounded-full overflow-hidden bg-parchment flex-shrink-0">
                      <Image src={thumb} alt="Thumb" fill sizes="40px" className="object-cover" />
                    </div>
                    <input
                      type="text"
                      value={thumb}
                      onChange={(e) => {
                        const next = [...homepage.miniThumbnails];
                        next[idx] = e.target.value;
                        setHomepage({ ...homepage, miniThumbnails: next });
                      }}
                      className="flex-1 px-2 py-1 rounded bg-ivory-50 border border-parchment font-mono text-[10px]"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        openPicker('photo', (url) => {
                          const next = [...homepage.miniThumbnails];
                          next[idx] = url;
                          setHomepage({ ...homepage, miniThumbnails: next });
                        })
                      }
                      className="px-2 py-1 rounded bg-brown text-ivory-50 font-semibold text-[10px]"
                    >
                      Pick
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
              <div>
                <label className="block font-semibold text-charcoal mb-1">Hero Eyebrow</label>
                <input
                  type="text"
                  value={homepage.eyebrow}
                  onChange={(e) => setHomepage({ ...homepage, eyebrow: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-white border border-parchment"
                />
              </div>
              <div>
                <label className="block font-semibold text-charcoal mb-1">Headline Line 1</label>
                <input
                  type="text"
                  value={homepage.headlineLine1}
                  onChange={(e) => setHomepage({ ...homepage, headlineLine1: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-white border border-parchment"
                />
              </div>
              <div>
                <label className="block font-semibold text-charcoal mb-1">Headline Line 2</label>
                <input
                  type="text"
                  value={homepage.headlineLine2}
                  onChange={(e) => setHomepage({ ...homepage, headlineLine2: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-white border border-parchment"
                />
              </div>
              <div>
                <label className="block font-semibold text-charcoal mb-1">Italic Accent Word</label>
                <input
                  type="text"
                  value={homepage.headlineAccent}
                  onChange={(e) => setHomepage({ ...homepage, headlineAccent: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-white border border-parchment"
                />
              </div>
            </div>

            <div>
              <label className="block font-semibold text-charcoal mb-1">Hero Editorial Description</label>
              <textarea
                rows={2}
                value={homepage.description}
                onChange={(e) => setHomepage({ ...homepage, description: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-white border border-parchment"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
              <div>
                <label className="block font-semibold text-charcoal mb-1">Primary Button Text</label>
                <input
                  type="text"
                  value={homepage.primaryCtaText}
                  onChange={(e) => setHomepage({ ...homepage, primaryCtaText: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-white border border-parchment"
                />
              </div>
              <div>
                <label className="block font-semibold text-charcoal mb-1">Primary Button Link</label>
                <input
                  type="text"
                  value={homepage.primaryCtaHref}
                  onChange={(e) => setHomepage({ ...homepage, primaryCtaHref: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-white border border-parchment font-mono"
                />
              </div>
              <div>
                <label className="block font-semibold text-charcoal mb-1">Secondary Link Text</label>
                <input
                  type="text"
                  value={homepage.secondaryCtaText}
                  onChange={(e) => setHomepage({ ...homepage, secondaryCtaText: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-white border border-parchment"
                />
              </div>
              <div>
                <label className="block font-semibold text-charcoal mb-1">Secondary Link URL</label>
                <input
                  type="text"
                  value={homepage.secondaryCtaHref}
                  onChange={(e) => setHomepage({ ...homepage, secondaryCtaHref: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-white border border-parchment font-mono"
                />
              </div>
            </div>
          </div>

          {/* 1B: Interactive Hero Study Video Reels */}
          <div className="bg-ivory-50 rounded-3xl border border-parchment p-6 sm:p-8 shadow-craft space-y-5">
            <div className="flex items-center justify-between border-b border-parchment pb-3">
              <div>
                <h2 className="font-serif text-xl font-medium text-charcoal">
                  2. Hero Interactive Study Video Reels ({homepage.heroReels.length})
                </h2>
                <p className="text-[11px] text-charcoal/60">
                  These are the pill buttons &amp; tall portrait video reels in the Hero section (play on mouse hover).
                </p>
              </div>
              <button
                type="button"
                onClick={handleAddHeroReel}
                className="px-3.5 py-2 rounded-xl bg-brown text-ivory-50 font-semibold flex items-center space-x-1 hover:bg-terracotta transition-colors"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Hero Study Reel</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {homepage.heroReels.map((reel, idx) => (
                <div key={reel.id || idx} className="p-4 rounded-2xl bg-white border border-parchment space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-terracotta uppercase tracking-wider text-[10px]">
                      Study Reel #{idx + 1}
                    </span>
                    {homepage.heroReels.length > 1 && (
                      <button
                        type="button"
                        onClick={() => handleRemoveHeroReel(idx)}
                        className="text-red-600 hover:underline flex items-center space-x-1 text-[11px]"
                      >
                        <Trash2 className="w-3 h-3" />
                        <span>Remove</span>
                      </button>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block font-semibold text-charcoal mb-1">Pill / Title Label</label>
                      <input
                        type="text"
                        value={reel.label}
                        onChange={(e) => {
                          const next = [...homepage.heroReels];
                          next[idx] = { ...next[idx], label: e.target.value };
                          setHomepage({ ...homepage, heroReels: next });
                        }}
                        className="w-full px-2.5 py-1.5 rounded-lg bg-ivory-50 border border-parchment"
                      />
                    </div>
                    <div>
                      <label className="block font-semibold text-charcoal mb-1">Top Badge Tag</label>
                      <input
                        type="text"
                        value={reel.tag}
                        onChange={(e) => {
                          const next = [...homepage.heroReels];
                          next[idx] = { ...next[idx], tag: e.target.value };
                          setHomepage({ ...homepage, heroReels: next });
                        }}
                        className="w-full px-2.5 py-1.5 rounded-lg bg-ivory-50 border border-parchment"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-semibold text-charcoal mb-1">Caption</label>
                    <input
                      type="text"
                      value={reel.caption}
                      onChange={(e) => {
                        const next = [...homepage.heroReels];
                        next[idx] = { ...next[idx], caption: e.target.value };
                        setHomepage({ ...homepage, heroReels: next });
                      }}
                      className="w-full px-2.5 py-1.5 rounded-lg bg-ivory-50 border border-parchment"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <div>
                      <label className="block font-semibold text-charcoal mb-1">Video File (.mp4)</label>
                      <div className="flex space-x-1">
                        <input
                          type="text"
                          value={reel.video}
                          onChange={(e) => {
                            const next = [...homepage.heroReels];
                            next[idx] = { ...next[idx], video: e.target.value };
                            setHomepage({ ...homepage, heroReels: next });
                          }}
                          className="flex-1 px-2 py-1.5 rounded-lg bg-ivory-50 border border-parchment font-mono text-[10px]"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            openPicker('video', (url) => {
                              const next = [...homepage.heroReels];
                              next[idx] = { ...next[idx], video: url };
                              setHomepage({ ...homepage, heroReels: next });
                            })
                          }
                          className="px-2.5 py-1.5 rounded-lg bg-terracotta text-white font-semibold"
                        >
                          <Film className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                    <div>
                      <label className="block font-semibold text-charcoal mb-1">Poster Photo (.jpg)</label>
                      <div className="flex space-x-1">
                        <input
                          type="text"
                          value={reel.poster}
                          onChange={(e) => {
                            const next = [...homepage.heroReels];
                            next[idx] = { ...next[idx], poster: e.target.value };
                            setHomepage({ ...homepage, heroReels: next });
                          }}
                          className="flex-1 px-2 py-1.5 rounded-lg bg-ivory-50 border border-parchment font-mono text-[10px]"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            openPicker('photo', (url) => {
                              const next = [...homepage.heroReels];
                              next[idx] = { ...next[idx], poster: url };
                              setHomepage({ ...homepage, heroReels: next });
                            })
                          }
                          className="px-2.5 py-1.5 rounded-lg bg-brown text-ivory-50 font-semibold"
                        >
                          <ImageIcon className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block font-semibold text-charcoal mb-1">Target Link (Inspect Piece)</label>
                    <input
                      type="text"
                      value={reel.href}
                      onChange={(e) => {
                        const next = [...homepage.heroReels];
                        next[idx] = { ...next[idx], href: e.target.value };
                        setHomepage({ ...homepage, heroReels: next });
                      }}
                      className="w-full px-2.5 py-1.5 rounded-lg bg-ivory-50 border border-parchment font-mono text-[11px]"
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* 2 Right-Hand Companion Video Cards */}
            <div className="pt-4 border-t border-parchment">
              <h3 className="font-serif text-base font-medium text-charcoal mb-3">
                Right-Hand Stacked Companion Video Cards (Top &amp; Bottom)
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {homepage.companionReels.map((comp, idx) => (
                  <div key={comp.id || idx} className="p-4 rounded-2xl bg-white border border-parchment space-y-3">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-brown">
                      {idx === 0 ? 'Top Companion Reel' : 'Bottom Companion Reel'}
                    </span>
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="block font-semibold text-charcoal mb-1">Eyebrow</label>
                        <input
                          type="text"
                          value={comp.eyebrow}
                          onChange={(e) => {
                            const next = [...homepage.companionReels];
                            next[idx] = { ...next[idx], eyebrow: e.target.value };
                            setHomepage({ ...homepage, companionReels: next });
                          }}
                          className="w-full px-2.5 py-1.5 rounded-lg bg-ivory-50 border border-parchment"
                        />
                      </div>
                      <div>
                        <label className="block font-semibold text-charcoal mb-1">Title</label>
                        <input
                          type="text"
                          value={comp.title}
                          onChange={(e) => {
                            const next = [...homepage.companionReels];
                            next[idx] = { ...next[idx], title: e.target.value };
                            setHomepage({ ...homepage, companionReels: next });
                          }}
                          className="w-full px-2.5 py-1.5 rounded-lg bg-ivory-50 border border-parchment"
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="block font-semibold text-charcoal mb-1">Video</label>
                        <div className="flex space-x-1">
                          <input
                            type="text"
                            value={comp.video}
                            onChange={(e) => {
                              const next = [...homepage.companionReels];
                              next[idx] = { ...next[idx], video: e.target.value };
                              setHomepage({ ...homepage, companionReels: next });
                            }}
                            className="flex-1 px-2 py-1.5 rounded-lg bg-ivory-50 border border-parchment font-mono text-[10px]"
                          />
                          <button
                            type="button"
                            onClick={() =>
                              openPicker('video', (url) => {
                                const next = [...homepage.companionReels];
                                next[idx] = { ...next[idx], video: url };
                                setHomepage({ ...homepage, companionReels: next });
                              })
                            }
                            className="px-2 py-1.5 rounded-lg bg-terracotta text-white"
                          >
                            <Film className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                      <div>
                        <label className="block font-semibold text-charcoal mb-1">Poster</label>
                        <div className="flex space-x-1">
                          <input
                            type="text"
                            value={comp.poster}
                            onChange={(e) => {
                              const next = [...homepage.companionReels];
                              next[idx] = { ...next[idx], poster: e.target.value };
                              setHomepage({ ...homepage, companionReels: next });
                            }}
                            className="flex-1 px-2 py-1.5 rounded-lg bg-ivory-50 border border-parchment font-mono text-[10px]"
                          />
                          <button
                            type="button"
                            onClick={() =>
                              openPicker('photo', (url) => {
                                const next = [...homepage.companionReels];
                                next[idx] = { ...next[idx], poster: url };
                                setHomepage({ ...homepage, companionReels: next });
                              })
                            }
                            className="px-2 py-1.5 rounded-lg bg-brown text-ivory-50"
                          >
                            <ImageIcon className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 1C: Heritage Spotlight Section (Bottom of Homepage) */}
          <div className="bg-ivory-50 rounded-3xl border border-parchment p-6 sm:p-8 shadow-craft space-y-5">
            <h2 className="font-serif text-xl font-medium text-charcoal border-b border-parchment pb-3">
              3. Homepage Philosophy Quote &amp; Editorial Doorway Cards
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block font-semibold text-charcoal mb-1">Philosophy Eyebrow</label>
                <input
                  type="text"
                  value={homepage.spotlightEyebrow}
                  onChange={(e) => setHomepage({ ...homepage, spotlightEyebrow: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-white border border-parchment"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block font-semibold text-charcoal mb-1">Philosophy Quote</label>
                <input
                  type="text"
                  value={homepage.spotlightQuote}
                  onChange={(e) => setHomepage({ ...homepage, spotlightQuote: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-white border border-parchment"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {homepage.spotlightDoorways.map((door, idx) => (
                <div key={door.id || idx} className="p-4 rounded-2xl bg-white border border-parchment space-y-3">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-terracotta">
                    Spotlight Card #{idx + 1}
                  </span>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block font-semibold text-charcoal mb-1">Eyebrow</label>
                      <input
                        type="text"
                        value={door.eyebrow}
                        onChange={(e) => {
                          const next = [...homepage.spotlightDoorways];
                          next[idx] = { ...next[idx], eyebrow: e.target.value };
                          setHomepage({ ...homepage, spotlightDoorways: next });
                        }}
                        className="w-full px-2.5 py-1.5 rounded-lg bg-ivory-50 border border-parchment"
                      />
                    </div>
                    <div>
                      <label className="block font-semibold text-charcoal mb-1">Title</label>
                      <input
                        type="text"
                        value={door.title}
                        onChange={(e) => {
                          const next = [...homepage.spotlightDoorways];
                          next[idx] = { ...next[idx], title: e.target.value };
                          setHomepage({ ...homepage, spotlightDoorways: next });
                        }}
                        className="w-full px-2.5 py-1.5 rounded-lg bg-ivory-50 border border-parchment"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block font-semibold text-charcoal mb-1">Description</label>
                    <textarea
                      rows={2}
                      value={door.description}
                      onChange={(e) => {
                        const next = [...homepage.spotlightDoorways];
                        next[idx] = { ...next[idx], description: e.target.value };
                        setHomepage({ ...homepage, spotlightDoorways: next });
                      }}
                      className="w-full px-2.5 py-1.5 rounded-lg bg-ivory-50 border border-parchment"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block font-semibold text-charcoal mb-1">Cover Photo</label>
                      <div className="flex space-x-1">
                        <input
                          type="text"
                          value={door.image}
                          onChange={(e) => {
                            const next = [...homepage.spotlightDoorways];
                            next[idx] = { ...next[idx], image: e.target.value };
                            setHomepage({ ...homepage, spotlightDoorways: next });
                          }}
                          className="flex-1 px-2 py-1.5 rounded-lg bg-ivory-50 border border-parchment font-mono text-[10px]"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            openPicker('photo', (url) => {
                              const next = [...homepage.spotlightDoorways];
                              next[idx] = { ...next[idx], image: url };
                              setHomepage({ ...homepage, spotlightDoorways: next });
                            })
                          }
                          className="px-2 py-1.5 rounded-lg bg-brown text-ivory-50"
                        >
                          <ImageIcon className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                    <div>
                      <label className="block font-semibold text-charcoal mb-1">Hover Video</label>
                      <div className="flex space-x-1">
                        <input
                          type="text"
                          value={door.video}
                          onChange={(e) => {
                            const next = [...homepage.spotlightDoorways];
                            next[idx] = { ...next[idx], video: e.target.value };
                            setHomepage({ ...homepage, spotlightDoorways: next });
                          }}
                          className="flex-1 px-2 py-1.5 rounded-lg bg-ivory-50 border border-parchment font-mono text-[10px]"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            openPicker('video', (url) => {
                              const next = [...homepage.spotlightDoorways];
                              next[idx] = { ...next[idx], video: url };
                              setHomepage({ ...homepage, spotlightDoorways: next });
                            })
                          }
                          className="px-2 py-1.5 rounded-lg bg-terracotta text-white"
                        >
                          <Film className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="px-8 py-3.5 rounded-2xl bg-terracotta text-white font-semibold uppercase tracking-wider hover:bg-terracotta-dark transition-colors flex items-center space-x-2 shadow-md"
              >
                <Save className="w-4 h-4" />
                <span>Publish Homepage Changes Live</span>
              </button>
            </div>
          </div>
        </form>
      )}

      {/* ======================================================== */}
      {/* TAB 2: MASTER ARTISANS MANAGER (/artisans)               */}
      {/* ======================================================== */}
      {activeTab === 'artisans' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-serif text-xl font-medium text-charcoal">
                Master Artisans Collective ({artisans.length})
              </h2>
              <p className="text-xs text-charcoal/60">
                Add or update master artisan profiles displayed on the /artisans page.
              </p>
            </div>
            <button
              onClick={handleOpenCreateArtisan}
              className="px-4 py-2.5 rounded-xl bg-terracotta text-white font-semibold text-xs uppercase tracking-wider hover:bg-terracotta-dark flex items-center space-x-1.5"
            >
              <Plus className="w-4 h-4" />
              <span>Add Artisan Profile</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {artisans.map((art) => (
              <div
                key={art.id}
                className="bg-ivory-50 rounded-3xl border border-parchment overflow-hidden shadow-craft flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-[4/5] bg-brown">
                    <Image src={art.portraitImage} alt={art.name} fill sizes="360px" className="object-cover" />
                    <div className="absolute top-3 right-3 flex space-x-1.5">
                      <button
                        onClick={() => handleOpenEditArtisan(art)}
                        className="p-2 rounded-xl bg-white/90 text-charcoal shadow"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => {
                          if (confirm(`Remove ${art.name}?`)) {
                            store.deleteArtisan(art.id);
                            syncAll();
                          }
                        }}
                        className="p-2 rounded-xl bg-white/90 text-red-600 shadow"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                  <div className="p-5 space-y-2">
                    <span className="text-[10px] uppercase tracking-wider text-terracotta font-bold">
                      {art.villageRegion}, {art.state} • {art.experienceYears} yrs
                    </span>
                    <h3 className="font-serif text-xl font-medium text-charcoal">{art.name}</h3>
                    <p className="text-xs text-brown font-medium">{art.craftSpecialty}</p>
                    <p className="text-xs text-charcoal/70 line-clamp-3 font-light">{art.bio}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* TAB 3: CRAFT DISCIPLINES & 4-STEP PROCESS (/craft)       */}
      {/* ======================================================== */}
      {activeTab === 'crafts' && (
        <div className="space-y-8 text-xs">
          {/* Regional Craft Disciplines */}
          <div className="bg-ivory-50 rounded-3xl border border-parchment p-6 sm:p-8 shadow-craft space-y-5">
            <div className="flex items-center justify-between border-b border-parchment pb-3">
              <div>
                <h2 className="font-serif text-xl font-medium text-charcoal">
                  Regional Craft Disciplines on /craft ({craftDisciplines.length})
                </h2>
                <p className="text-charcoal/60">
                  Add, edit, or reorder craft chapters with live video reels and still photos.
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  setCraftDisciplines([
                    ...craftDisciplines,
                    {
                      id: `craft-${Date.now()}`,
                      title: 'New Craft Discipline',
                      region: 'Mithila Atelier, Bihar',
                      era: 'Living Heritage Lineage',
                      desc: 'Describe the technique, brushes, and cultural significance.',
                      materials: '100% Handloom Tussar Silk & Earth Pigments',
                      image: '/media/p/bird-stole-1.jpg',
                      video: '/media/v/bird-stole.mp4',
                      shopCategory: categories[0]?.id || 'cat-dupattas',
                    },
                  ])
                }
                className="px-4 py-2 rounded-xl bg-brown text-ivory-50 font-semibold flex items-center space-x-1"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Craft Discipline</span>
              </button>
            </div>

            <div className="space-y-4">
              {craftDisciplines.map((c, idx) => (
                <div key={c.id || idx} className="p-5 rounded-2xl bg-white border border-parchment space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-terracotta uppercase tracking-wider">
                      Discipline #{idx + 1}: {c.title}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setCraftDisciplines(craftDisciplines.filter((_, i) => i !== idx))
                      }
                      className="text-red-600 hover:underline flex items-center space-x-1"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Delete</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label className="block font-semibold mb-1">Title</label>
                      <input
                        type="text"
                        value={c.title}
                        onChange={(e) => {
                          const next = [...craftDisciplines];
                          next[idx] = { ...next[idx], title: e.target.value };
                          setCraftDisciplines(next);
                        }}
                        className="w-full px-3 py-2 rounded-xl bg-ivory-50 border border-parchment"
                      />
                    </div>
                    <div>
                      <label className="block font-semibold mb-1">Region</label>
                      <input
                        type="text"
                        value={c.region}
                        onChange={(e) => {
                          const next = [...craftDisciplines];
                          next[idx] = { ...next[idx], region: e.target.value };
                          setCraftDisciplines(next);
                        }}
                        className="w-full px-3 py-2 rounded-xl bg-ivory-50 border border-parchment"
                      />
                    </div>
                    <div>
                      <label className="block font-semibold mb-1">Era / Badge</label>
                      <input
                        type="text"
                        value={c.era}
                        onChange={(e) => {
                          const next = [...craftDisciplines];
                          next[idx] = { ...next[idx], era: e.target.value };
                          setCraftDisciplines(next);
                        }}
                        className="w-full px-3 py-2 rounded-xl bg-ivory-50 border border-parchment"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block font-semibold mb-1">Narrative Description</label>
                      <textarea
                        rows={2}
                        value={c.desc}
                        onChange={(e) => {
                          const next = [...craftDisciplines];
                          next[idx] = { ...next[idx], desc: e.target.value };
                          setCraftDisciplines(next);
                        }}
                        className="w-full px-3 py-2 rounded-xl bg-ivory-50 border border-parchment"
                      />
                    </div>
                    <div>
                      <label className="block font-semibold mb-1">Natural Materiality</label>
                      <textarea
                        rows={2}
                        value={c.materials}
                        onChange={(e) => {
                          const next = [...craftDisciplines];
                          next[idx] = { ...next[idx], materials: e.target.value };
                          setCraftDisciplines(next);
                        }}
                        className="w-full px-3 py-2 rounded-xl bg-ivory-50 border border-parchment"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label className="block font-semibold mb-1">Still Photo</label>
                      <div className="flex space-x-1">
                        <input
                          type="text"
                          value={c.image}
                          onChange={(e) => {
                            const next = [...craftDisciplines];
                            next[idx] = { ...next[idx], image: e.target.value };
                            setCraftDisciplines(next);
                          }}
                          className="flex-1 px-2.5 py-1.5 rounded-xl bg-ivory-50 border border-parchment font-mono text-[10px]"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            openPicker('photo', (url) => {
                              const next = [...craftDisciplines];
                              next[idx] = { ...next[idx], image: url };
                              setCraftDisciplines(next);
                            })
                          }
                          className="px-3 py-1.5 rounded-xl bg-brown text-ivory-50"
                        >
                          Pick
                        </button>
                      </div>
                    </div>
                    <div>
                      <label className="block font-semibold mb-1">Video Reel</label>
                      <div className="flex space-x-1">
                        <input
                          type="text"
                          value={c.video}
                          onChange={(e) => {
                            const next = [...craftDisciplines];
                            next[idx] = { ...next[idx], video: e.target.value };
                            setCraftDisciplines(next);
                          }}
                          className="flex-1 px-2.5 py-1.5 rounded-xl bg-ivory-50 border border-parchment font-mono text-[10px]"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            openPicker('video', (url) => {
                              const next = [...craftDisciplines];
                              next[idx] = { ...next[idx], video: url };
                              setCraftDisciplines(next);
                            })
                          }
                          className="px-3 py-1.5 rounded-xl bg-terracotta text-white"
                        >
                          Pick
                        </button>
                      </div>
                    </div>
                    <div>
                      <label className="block font-semibold mb-1">Linked Shop Category</label>
                      <select
                        value={c.shopCategory}
                        onChange={(e) => {
                          const next = [...craftDisciplines];
                          next[idx] = { ...next[idx], shopCategory: e.target.value };
                          setCraftDisciplines(next);
                        }}
                        className="w-full px-3 py-1.5 rounded-xl bg-ivory-50 border border-parchment"
                      >
                        {categories.map((cat) => (
                          <option key={cat.id} value={cat.id}>
                            {cat.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => {
                store.saveCraftDisciplines(craftDisciplines);
                flashSaved('Craft disciplines updated live!');
              }}
              className="px-6 py-3 rounded-xl bg-terracotta text-white font-semibold uppercase tracking-wider flex items-center space-x-2"
            >
              <Save className="w-4 h-4" />
              <span>Save Craft Disciplines</span>
            </button>
          </div>

          {/* 4-Step Craftsmanship Process */}
          <div className="bg-ivory-50 rounded-3xl border border-parchment p-6 sm:p-8 shadow-craft space-y-5">
            <h2 className="font-serif text-xl font-medium text-charcoal border-b border-parchment pb-3">
              Interactive 4-Step Craftsmanship Process
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {craftSteps.map((step, idx) => (
                <div key={step.id || idx} className="p-4 rounded-2xl bg-white border border-parchment space-y-3">
                  <span className="font-mono font-bold text-terracotta">
                    Phase {step.number}: {step.title}
                  </span>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block font-semibold mb-1">Phase Title</label>
                      <input
                        type="text"
                        value={step.title}
                        onChange={(e) => {
                          const next = [...craftSteps];
                          next[idx] = { ...next[idx], title: e.target.value };
                          setCraftSteps(next);
                        }}
                        className="w-full px-2.5 py-1.5 rounded-lg bg-ivory-50 border border-parchment"
                      />
                    </div>
                    <div>
                      <label className="block font-semibold mb-1">Subtitle</label>
                      <input
                        type="text"
                        value={step.subtitle}
                        onChange={(e) => {
                          const next = [...craftSteps];
                          next[idx] = { ...next[idx], subtitle: e.target.value };
                          setCraftSteps(next);
                        }}
                        className="w-full px-2.5 py-1.5 rounded-lg bg-ivory-50 border border-parchment"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block font-semibold mb-1">Description</label>
                    <textarea
                      rows={2}
                      value={step.desc}
                      onChange={(e) => {
                        const next = [...craftSteps];
                        next[idx] = { ...next[idx], desc: e.target.value };
                        setCraftSteps(next);
                      }}
                      className="w-full px-2.5 py-1.5 rounded-lg bg-ivory-50 border border-parchment"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block font-semibold mb-1">Phase Video</label>
                      <div className="flex space-x-1">
                        <input
                          type="text"
                          value={step.video}
                          onChange={(e) => {
                            const next = [...craftSteps];
                            next[idx] = { ...next[idx], video: e.target.value };
                            setCraftSteps(next);
                          }}
                          className="flex-1 px-2 py-1.5 rounded-lg bg-ivory-50 border border-parchment font-mono text-[10px]"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            openPicker('video', (url) => {
                              const next = [...craftSteps];
                              next[idx] = { ...next[idx], video: url };
                              setCraftSteps(next);
                            })
                          }
                          className="px-2 py-1.5 rounded-lg bg-terracotta text-white"
                        >
                          <Film className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                    <div>
                      <label className="block font-semibold mb-1">Poster Image</label>
                      <div className="flex space-x-1">
                        <input
                          type="text"
                          value={step.image}
                          onChange={(e) => {
                            const next = [...craftSteps];
                            next[idx] = { ...next[idx], image: e.target.value };
                            setCraftSteps(next);
                          }}
                          className="flex-1 px-2 py-1.5 rounded-lg bg-ivory-50 border border-parchment font-mono text-[10px]"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            openPicker('photo', (url) => {
                              const next = [...craftSteps];
                              next[idx] = { ...next[idx], image: url };
                              setCraftSteps(next);
                            })
                          }
                          className="px-2 py-1.5 rounded-lg bg-brown text-ivory-50"
                        >
                          <ImageIcon className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <button
              type="button"
              onClick={() => {
                store.saveCraftSteps(craftSteps);
                flashSaved('4-Step Craftsmanship Process saved!');
              }}
              className="px-6 py-3 rounded-xl bg-terracotta text-white font-semibold uppercase tracking-wider flex items-center space-x-2"
            >
              <Save className="w-4 h-4" />
              <span>Save 4-Step Process</span>
            </button>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* TAB 4: PATTERN ARCHIVE (/patterns)                       */}
      {/* ======================================================== */}
      {activeTab === 'patterns' && (
        <div className="bg-ivory-50 rounded-3xl border border-parchment p-6 sm:p-8 shadow-craft space-y-5 text-xs">
          <div className="flex items-center justify-between border-b border-parchment pb-3">
            <div>
              <h2 className="font-serif text-xl font-medium text-charcoal">
                Sacred Pattern Archive on /patterns ({patterns.length})
              </h2>
              <p className="text-charcoal/60">
                Edit or add motifs, pigment recipes, linework techniques, and studio video reels.
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                setPatterns([
                  ...patterns,
                  {
                    id: `pat-${Date.now()}`,
                    name: 'New Sacred Motif',
                    regionalOrigin: 'Mithila Region, Bihar',
                    centuryOrigin: 'Classical Courtyard Lineage',
                    symbolism: 'Auspicious harmony and natural abundance.',
                    pigmentRecipe: 'Earth clay, moss green, and golden ochre mineral washes.',
                    lineworkTechnique: 'Freehand Kachni parallel nib hatching.',
                    quote: 'Every line remembers the hand that drew it.',
                    videoUrl: '/media/v/fish-linework.mp4',
                    posterUrl: '/media/p/fish-linework-1.jpg',
                  },
                ])
              }
              className="px-4 py-2 rounded-xl bg-brown text-ivory-50 font-semibold flex items-center space-x-1"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Pattern Entry</span>
            </button>
          </div>

          <div className="space-y-4">
            {patterns.map((pat, idx) => (
              <div key={pat.id || idx} className="p-5 rounded-2xl bg-white border border-parchment space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-terracotta uppercase tracking-wider">
                    Plate 0{idx + 1}: {pat.name}
                  </span>
                  {patterns.length > 1 && (
                    <button
                      type="button"
                      onClick={() => setPatterns(patterns.filter((_, i) => i !== idx))}
                      className="text-red-600 hover:underline flex items-center space-x-1"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Remove</span>
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block font-semibold mb-1">Pattern Name</label>
                    <input
                      type="text"
                      value={pat.name}
                      onChange={(e) => {
                        const next = [...patterns];
                        next[idx] = { ...next[idx], name: e.target.value };
                        setPatterns(next);
                      }}
                      className="w-full px-3 py-2 rounded-xl bg-ivory-50 border border-parchment"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold mb-1">Regional Origin</label>
                    <input
                      type="text"
                      value={pat.regionalOrigin}
                      onChange={(e) => {
                        const next = [...patterns];
                        next[idx] = { ...next[idx], regionalOrigin: e.target.value };
                        setPatterns(next);
                      }}
                      className="w-full px-3 py-2 rounded-xl bg-ivory-50 border border-parchment"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold mb-1">Historical Lineage</label>
                    <input
                      type="text"
                      value={pat.centuryOrigin}
                      onChange={(e) => {
                        const next = [...patterns];
                        next[idx] = { ...next[idx], centuryOrigin: e.target.value };
                        setPatterns(next);
                      }}
                      className="w-full px-3 py-2 rounded-xl bg-ivory-50 border border-parchment"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block font-semibold mb-1">Symbolic Meaning</label>
                    <textarea
                      rows={2}
                      value={pat.symbolism}
                      onChange={(e) => {
                        const next = [...patterns];
                        next[idx] = { ...next[idx], symbolism: e.target.value };
                        setPatterns(next);
                      }}
                      className="w-full px-3 py-2 rounded-xl bg-ivory-50 border border-parchment"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold mb-1">Pigment Chemistry</label>
                    <textarea
                      rows={2}
                      value={pat.pigmentRecipe}
                      onChange={(e) => {
                        const next = [...patterns];
                        next[idx] = { ...next[idx], pigmentRecipe: e.target.value };
                        setPatterns(next);
                      }}
                      className="w-full px-3 py-2 rounded-xl bg-ivory-50 border border-parchment"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold mb-1">Linework Technique</label>
                    <textarea
                      rows={2}
                      value={pat.lineworkTechnique}
                      onChange={(e) => {
                        const next = [...patterns];
                        next[idx] = { ...next[idx], lineworkTechnique: e.target.value };
                        setPatterns(next);
                      }}
                      className="w-full px-3 py-2 rounded-xl bg-ivory-50 border border-parchment"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block font-semibold mb-1">Curatorial Quote</label>
                    <input
                      type="text"
                      value={pat.quote}
                      onChange={(e) => {
                        const next = [...patterns];
                        next[idx] = { ...next[idx], quote: e.target.value };
                        setPatterns(next);
                      }}
                      className="w-full px-3 py-2 rounded-xl bg-ivory-50 border border-parchment"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold mb-1">Video Reel</label>
                    <div className="flex space-x-1">
                      <input
                        type="text"
                        value={pat.videoUrl}
                        onChange={(e) => {
                          const next = [...patterns];
                          next[idx] = { ...next[idx], videoUrl: e.target.value };
                          setPatterns(next);
                        }}
                        className="flex-1 px-2.5 py-2 rounded-xl bg-ivory-50 border border-parchment font-mono text-[10px]"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          openPicker('video', (url) => {
                            const next = [...patterns];
                            next[idx] = { ...next[idx], videoUrl: url };
                            setPatterns(next);
                          })
                        }
                        className="px-3 py-2 rounded-xl bg-terracotta text-white"
                      >
                        Pick
                      </button>
                    </div>
                  </div>
                  <div>
                    <label className="block font-semibold mb-1">Poster Image</label>
                    <div className="flex space-x-1">
                      <input
                        type="text"
                        value={pat.posterUrl}
                        onChange={(e) => {
                          const next = [...patterns];
                          next[idx] = { ...next[idx], posterUrl: e.target.value };
                          setPatterns(next);
                        }}
                        className="flex-1 px-2.5 py-2 rounded-xl bg-ivory-50 border border-parchment font-mono text-[10px]"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          openPicker('photo', (url) => {
                            const next = [...patterns];
                            next[idx] = { ...next[idx], posterUrl: url };
                            setPatterns(next);
                          })
                        }
                        className="px-3 py-2 rounded-xl bg-brown text-ivory-50"
                      >
                        Pick
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={() => {
              store.savePatternArchive(patterns);
              flashSaved('Pattern Archive published live!');
            }}
            className="px-6 py-3 rounded-xl bg-terracotta text-white font-semibold uppercase tracking-wider flex items-center space-x-2"
          >
            <Save className="w-4 h-4" />
            <span>Save Pattern Archive</span>
          </button>
        </div>
      )}

      {/* ======================================================== */}
      {/* TAB 5: JOURNAL ESSAYS MANAGER (/journal)                 */}
      {/* ======================================================== */}
      {activeTab === 'journal' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-serif text-xl font-medium text-charcoal">
                The Tantukala Journal Essays ({journalPosts.length})
              </h2>
              <p className="text-xs text-charcoal/60">
                Publish new essays or edit existing articles on /journal.
              </p>
            </div>
            <button
              onClick={handleOpenCreatePost}
              className="px-4 py-2.5 rounded-xl bg-terracotta text-white font-semibold text-xs uppercase tracking-wider hover:bg-terracotta-dark flex items-center space-x-1.5"
            >
              <Plus className="w-4 h-4" />
              <span>Write New Essay</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {journalPosts.map((post) => (
              <div
                key={post.id}
                className="bg-ivory-50 rounded-3xl border border-parchment overflow-hidden shadow-craft flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-[16/10] bg-parchment">
                    <Image src={post.coverImage} alt={post.title} fill sizes="360px" className="object-cover" />
                  </div>
                  <div className="p-5 space-y-2">
                    <span className="text-[10px] uppercase tracking-wider text-terracotta font-bold">
                      {post.category} • {post.readingTime}
                    </span>
                    <h3 className="font-serif text-lg font-medium text-charcoal">{post.title}</h3>
                    <p className="text-xs text-charcoal/70 line-clamp-3 font-light">{post.excerpt}</p>
                  </div>
                </div>
                <div className="p-5 pt-3 border-t border-parchment flex items-center justify-between text-xs">
                  <button
                    onClick={() => handleOpenEditPost(post)}
                    className="px-3 py-1.5 rounded-xl bg-white border border-parchment font-semibold flex items-center space-x-1"
                  >
                    <Edit2 className="w-3 h-3" />
                    <span>Edit Essay</span>
                  </button>
                  <button
                    onClick={() => {
                      if (confirm(`Delete essay "${post.title}"?`)) {
                        store.deleteJournalPost(post.id);
                        syncAll();
                      }
                    }}
                    className="p-1.5 rounded-xl border border-red-200 text-red-600 hover:bg-red-50"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* TAB 6: OUR STORY & CONTACT FAQS (/story & /contact)      */}
      {/* ======================================================== */}
      {activeTab === 'story' && (
        <div className="space-y-8 text-xs">
          {/* Our Story Editor */}
          <div className="bg-ivory-50 rounded-3xl border border-parchment p-6 sm:p-8 shadow-craft space-y-5">
            <h2 className="font-serif text-xl font-medium text-charcoal border-b border-parchment pb-3">
              Our Story Page (/story) Narrative &amp; Three Sacred Principles
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block font-semibold mb-1">Page Eyebrow</label>
                <input
                  type="text"
                  value={story.eyebrow}
                  onChange={(e) => setStory({ ...story, eyebrow: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-white border border-parchment"
                />
              </div>
              <div>
                <label className="block font-semibold mb-1">Page Headline</label>
                <input
                  type="text"
                  value={story.title}
                  onChange={(e) => setStory({ ...story, title: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-white border border-parchment"
                />
              </div>
              <div>
                <label className="block font-semibold mb-1">Subtitle</label>
                <input
                  type="text"
                  value={story.subtitle}
                  onChange={(e) => setStory({ ...story, subtitle: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-white border border-parchment"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block font-semibold mb-1">Story Video Reel</label>
                <div className="flex space-x-1">
                  <input
                    type="text"
                    value={story.videoUrl}
                    onChange={(e) => setStory({ ...story, videoUrl: e.target.value })}
                    className="flex-1 px-2.5 py-2 rounded-xl bg-white border border-parchment font-mono text-[10px]"
                  />
                  <button
                    type="button"
                    onClick={() => openPicker('video', (url) => setStory((s) => ({ ...s, videoUrl: url })))}
                    className="px-3 py-2 rounded-xl bg-terracotta text-white"
                  >
                    Pick
                  </button>
                </div>
              </div>
              <div>
                <label className="block font-semibold mb-1">Video Poster Photo</label>
                <div className="flex space-x-1">
                  <input
                    type="text"
                    value={story.videoPoster}
                    onChange={(e) => setStory({ ...story, videoPoster: e.target.value })}
                    className="flex-1 px-2.5 py-2 rounded-xl bg-white border border-parchment font-mono text-[10px]"
                  />
                  <button
                    type="button"
                    onClick={() => openPicker('photo', (url) => setStory((s) => ({ ...s, videoPoster: url })))}
                    className="px-3 py-2 rounded-xl bg-brown text-ivory-50"
                  >
                    Pick
                  </button>
                </div>
              </div>
              <div>
                <label className="block font-semibold mb-1">Companion Photo</label>
                <div className="flex space-x-1">
                  <input
                    type="text"
                    value={story.secondaryImage}
                    onChange={(e) => setStory({ ...story, secondaryImage: e.target.value })}
                    className="flex-1 px-2.5 py-2 rounded-xl bg-white border border-parchment font-mono text-[10px]"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      openPicker('photo', (url) => setStory((s) => ({ ...s, secondaryImage: url })))
                    }
                    className="px-3 py-2 rounded-xl bg-brown text-ivory-50"
                  >
                    Pick
                  </button>
                </div>
              </div>
            </div>

            <div>
              <label className="block font-semibold mb-1">Story Narrative Paragraphs</label>
              <div className="space-y-2">
                {story.paragraphs.map((p, idx) => (
                  <textarea
                    key={idx}
                    rows={2}
                    value={p}
                    onChange={(e) => {
                      const next = [...story.paragraphs];
                      next[idx] = e.target.value;
                      setStory({ ...story, paragraphs: next });
                    }}
                    className="w-full px-3 py-2 rounded-xl bg-white border border-parchment"
                  />
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {story.principles.map((pr, idx) => (
                <div key={idx} className="p-4 rounded-2xl bg-white border border-parchment space-y-2">
                  <span className="font-bold text-terracotta">Principle {pr.number}</span>
                  <input
                    type="text"
                    value={pr.title}
                    onChange={(e) => {
                      const next = [...story.principles];
                      next[idx] = { ...next[idx], title: e.target.value };
                      setStory({ ...story, principles: next });
                    }}
                    className="w-full px-2.5 py-1.5 rounded-lg bg-ivory-50 border border-parchment font-semibold"
                  />
                  <textarea
                    rows={3}
                    value={pr.description}
                    onChange={(e) => {
                      const next = [...story.principles];
                      next[idx] = { ...next[idx], description: e.target.value };
                      setStory({ ...story, principles: next });
                    }}
                    className="w-full px-2.5 py-1.5 rounded-lg bg-ivory-50 border border-parchment"
                  />
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => {
                store.updateStoryContent(story);
                flashSaved('Our Story page updated live!');
              }}
              className="px-6 py-3 rounded-xl bg-terracotta text-white font-semibold uppercase tracking-wider flex items-center space-x-2"
            >
              <Save className="w-4 h-4" />
              <span>Save Our Story Page</span>
            </button>
          </div>

          {/* Contact FAQs Manager */}
          <div className="bg-ivory-50 rounded-3xl border border-parchment p-6 sm:p-8 shadow-craft space-y-5">
            <div className="flex items-center justify-between border-b border-parchment pb-3">
              <div>
                <h2 className="font-serif text-xl font-medium text-charcoal">
                  Frequently Asked Questions on /contact ({faqs.length})
                </h2>
              </div>
              <button
                type="button"
                onClick={() =>
                  setFaqs([
                    ...faqs,
                    {
                      id: `faq-${Date.now()}`,
                      question: 'New Question?',
                      answer: 'Provide a helpful curatorial response.',
                    },
                  ])
                }
                className="px-4 py-2 rounded-xl bg-brown text-ivory-50 font-semibold flex items-center space-x-1"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add FAQ</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {faqs.map((faq, idx) => (
                <div key={faq.id || idx} className="p-4 rounded-2xl bg-white border border-parchment space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-terracotta">FAQ #{idx + 1}</span>
                    <button
                      type="button"
                      onClick={() => setFaqs(faqs.filter((_, i) => i !== idx))}
                      className="text-red-600 hover:underline text-[11px]"
                    >
                      Remove
                    </button>
                  </div>
                  <input
                    type="text"
                    value={faq.question}
                    onChange={(e) => {
                      const next = [...faqs];
                      next[idx] = { ...next[idx], question: e.target.value };
                      setFaqs(next);
                    }}
                    className="w-full px-3 py-1.5 rounded-xl bg-ivory-50 border border-parchment font-semibold"
                  />
                  <textarea
                    rows={2}
                    value={faq.answer}
                    onChange={(e) => {
                      const next = [...faqs];
                      next[idx] = { ...next[idx], answer: e.target.value };
                      setFaqs(next);
                    }}
                    className="w-full px-3 py-1.5 rounded-xl bg-ivory-50 border border-parchment"
                  />
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => {
                store.saveFaqs(faqs);
                flashSaved('Contact FAQs saved!');
              }}
              className="px-6 py-3 rounded-xl bg-terracotta text-white font-semibold uppercase tracking-wider flex items-center space-x-2"
            >
              <Save className="w-4 h-4" />
              <span>Save FAQs</span>
            </button>
          </div>
        </div>
      )}

      {/* ARTISAN MODAL */}
      {artisanModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-charcoal/70 backdrop-blur-sm">
          <div className="bg-ivory-50 rounded-3xl border border-parchment shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6 sm:p-8 space-y-4 text-xs">
            <div className="flex items-center justify-between border-b border-parchment pb-3">
              <h3 className="font-serif text-2xl text-charcoal font-medium">
                {editingArtisan ? `Edit ${editingArtisan.name}` : 'Add Master Artisan'}
              </h3>
              <button onClick={() => setArtisanModalOpen(false)} className="p-1.5 text-charcoal/60">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveArtisan} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold mb-1">Artisan Name *</label>
                  <input
                    type="text"
                    required
                    value={artisanForm.name}
                    onChange={(e) => setArtisanForm({ ...artisanForm, name: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-white border border-parchment"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1">Craft Specialty *</label>
                  <input
                    type="text"
                    required
                    value={artisanForm.craftSpecialty}
                    onChange={(e) => setArtisanForm({ ...artisanForm, craftSpecialty: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-white border border-parchment"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block font-semibold mb-1">Village / Cluster</label>
                  <input
                    type="text"
                    value={artisanForm.villageRegion}
                    onChange={(e) => setArtisanForm({ ...artisanForm, villageRegion: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-white border border-parchment"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1">State</label>
                  <input
                    type="text"
                    value={artisanForm.state}
                    onChange={(e) => setArtisanForm({ ...artisanForm, state: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-white border border-parchment"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1">Experience (Years)</label>
                  <input
                    type="number"
                    value={artisanForm.experienceYears}
                    onChange={(e) =>
                      setArtisanForm({ ...artisanForm, experienceYears: Number(e.target.value) })
                    }
                    className="w-full px-3 py-2 rounded-xl bg-white border border-parchment"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold mb-1">Biography</label>
                <textarea
                  rows={3}
                  value={artisanForm.bio}
                  onChange={(e) => setArtisanForm({ ...artisanForm, bio: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-white border border-parchment"
                />
              </div>

              <div>
                <label className="block font-semibold mb-1">Personal Quote</label>
                <input
                  type="text"
                  value={artisanForm.quote}
                  onChange={(e) => setArtisanForm({ ...artisanForm, quote: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-white border border-parchment"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold mb-1">Portrait Photo</label>
                  <div className="flex space-x-1">
                    <input
                      type="text"
                      value={artisanForm.portraitImage}
                      onChange={(e) => setArtisanForm({ ...artisanForm, portraitImage: e.target.value })}
                      className="flex-1 px-2.5 py-2 rounded-xl bg-white border border-parchment font-mono text-[10px]"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        openPicker('photo', (url) =>
                          setArtisanForm((p) => ({ ...p, portraitImage: url }))
                        )
                      }
                      className="px-3 py-2 rounded-xl bg-brown text-ivory-50"
                    >
                      Pick
                    </button>
                  </div>
                </div>
                <div>
                  <label className="block font-semibold mb-1">Studio Video Reel</label>
                  <div className="flex space-x-1">
                    <input
                      type="text"
                      value={artisanForm.videoUrl}
                      onChange={(e) => setArtisanForm({ ...artisanForm, videoUrl: e.target.value })}
                      className="flex-1 px-2.5 py-2 rounded-xl bg-white border border-parchment font-mono text-[10px]"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        openPicker('video', (url) => setArtisanForm((p) => ({ ...p, videoUrl: url })))
                      }
                      className="px-3 py-2 rounded-xl bg-terracotta text-white"
                    >
                      Pick
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex justify-end space-x-3 pt-3 border-t border-parchment">
                <button
                  type="button"
                  onClick={() => setArtisanModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-parchment bg-white font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-terracotta text-white font-semibold"
                >
                  Save Artisan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* JOURNAL MODAL */}
      {journalModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-charcoal/70 backdrop-blur-sm">
          <div className="bg-ivory-50 rounded-3xl border border-parchment shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6 sm:p-8 space-y-4 text-xs">
            <div className="flex items-center justify-between border-b border-parchment pb-3">
              <h3 className="font-serif text-2xl text-charcoal font-medium">
                {editingPost ? 'Edit Journal Essay' : 'Write New Journal Essay'}
              </h3>
              <button onClick={() => setJournalModalOpen(false)} className="p-1.5 text-charcoal/60">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSavePost} className="space-y-4">
              <div>
                <label className="block font-semibold mb-1">Essay Title *</label>
                <input
                  type="text"
                  required
                  value={postForm.title}
                  onChange={(e) => setPostForm({ ...postForm, title: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-white border border-parchment"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block font-semibold mb-1">Category</label>
                  <input
                    type="text"
                    value={postForm.category}
                    onChange={(e) => setPostForm({ ...postForm, category: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-white border border-parchment"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1">Author</label>
                  <input
                    type="text"
                    value={postForm.author}
                    onChange={(e) => setPostForm({ ...postForm, author: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-white border border-parchment"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1">Reading Time</label>
                  <input
                    type="text"
                    value={postForm.readingTime}
                    onChange={(e) => setPostForm({ ...postForm, readingTime: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-white border border-parchment"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold mb-1">Cover Photograph</label>
                <div className="flex space-x-2">
                  <input
                    type="text"
                    value={postForm.coverImage}
                    onChange={(e) => setPostForm({ ...postForm, coverImage: e.target.value })}
                    className="flex-1 px-3 py-2 rounded-xl bg-white border border-parchment font-mono text-[11px]"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      openPicker('photo', (url) => setPostForm((p) => ({ ...p, coverImage: url })))
                    }
                    className="px-3 py-2 rounded-xl bg-brown text-ivory-50 font-semibold"
                  >
                    Pick Photo
                  </button>
                </div>
              </div>

              <div>
                <label className="block font-semibold mb-1">Short Excerpt</label>
                <textarea
                  rows={2}
                  value={postForm.excerpt}
                  onChange={(e) => setPostForm({ ...postForm, excerpt: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-white border border-parchment"
                />
              </div>

              <div>
                <label className="block font-semibold mb-1">Full Essay Body (Supports ### Subheadings)</label>
                <textarea
                  rows={6}
                  value={postForm.content}
                  onChange={(e) => setPostForm({ ...postForm, content: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-white border border-parchment"
                />
              </div>

              <div className="flex justify-end space-x-3 pt-3 border-t border-parchment">
                <button
                  type="button"
                  onClick={() => setJournalModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-parchment bg-white font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-terracotta text-white font-semibold"
                >
                  Publish Essay
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <MediaPickerModal
        isOpen={pickerOpen}
        onClose={() => setPickerOpen(false)}
        mode={pickerMode}
        onSelect={pickerCallback}
      />
    </div>
  );
}
