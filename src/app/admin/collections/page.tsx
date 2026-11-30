'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Layers,
  Plus,
  Edit2,
  Trash2,
  Eye,
  X,
  Image as ImageIcon,
  Film,
  Tag,
} from 'lucide-react';
import { store } from '@/lib/store';
import { Collection, Category } from '@/types';
import { MediaPickerModal } from '@/components/admin/MediaPickerModal';

export default function AdminCollectionsPage() {
  const [activeTab, setActiveTab] = useState<'collections' | 'categories'>('collections');
  const [collections, setCollections] = useState<Collection[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);

  // Collection Modal State
  const [isColModalOpen, setIsColModalOpen] = useState(false);
  const [editingCol, setEditingCol] = useState<Collection | null>(null);
  const [colForm, setColForm] = useState({
    title: '',
    slug: '',
    subtitle: '',
    description: '',
    editorialStory: '',
    imageUrl: '/media/p/bird-stole-2.jpg',
    bannerUrl: '/media/p/birdcage-1.jpg',
    videoUrl: '/media/v/bird-stole.mp4',
    isFeatured: true,
    sortOrder: 1,
  });

  // Category Modal State
  const [isCatModalOpen, setIsCatModalOpen] = useState(false);
  const [editingCat, setEditingCat] = useState<Category | null>(null);
  const [catForm, setCatForm] = useState({
    name: '',
    slug: '',
    description: '',
    imageUrl: '/media/p/birdcage-1.jpg',
    sortOrder: 1,
  });

  // Media Picker State
  const [pickerOpen, setPickerOpen] = useState(false);
  const [pickerMode, setPickerMode] = useState<'photo' | 'video'>('photo');
  const [pickerCallback, setPickerCallback] = useState<(url: string) => void>(() => {});

  const refresh = () => {
    setCollections(store.getCollections());
    setCategories(store.getCategories());
  };

  useEffect(() => {
    refresh();
    window.addEventListener('tantukala-store-updated', refresh);
    return () => window.removeEventListener('tantukala-store-updated', refresh);
  }, []);

  // Collection CRUD handlers
  const handleOpenCreateCol = () => {
    setEditingCol(null);
    setColForm({
      title: '',
      slug: '',
      subtitle: 'Hand-Painted Mithila Capsule',
      description: '',
      editorialStory: '',
      imageUrl: '/media/p/bird-stole-2.jpg',
      bannerUrl: '/media/p/birdcage-1.jpg',
      videoUrl: '/media/v/bird-stole.mp4',
      isFeatured: true,
      sortOrder: collections.length + 1,
    });
    setIsColModalOpen(true);
  };

  const handleOpenEditCol = (col: Collection) => {
    setEditingCol(col);
    setColForm({
      title: col.title,
      slug: col.slug,
      subtitle: col.subtitle,
      description: col.description,
      editorialStory: col.editorialStory,
      imageUrl: col.imageUrl,
      bannerUrl: col.bannerUrl || col.imageUrl,
      videoUrl: col.videoUrl || '',
      isFeatured: col.isFeatured,
      sortOrder: col.sortOrder,
    });
    setIsColModalOpen(true);
  };

  const handleSaveCol = (e: React.FormEvent) => {
    e.preventDefault();
    const slug =
      colForm.slug.trim() ||
      colForm.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)+/g, '');

    const payload = {
      ...colForm,
      slug,
      sortOrder: Number(colForm.sortOrder),
    };

    if (editingCol) {
      store.updateCollection(editingCol.id, payload);
    } else {
      store.createCollection(payload);
    }
    refresh();
    setIsColModalOpen(false);
  };

  const handleDeleteCol = (id: string) => {
    if (confirm('Delete this collection capsule?')) {
      store.deleteCollection(id);
      refresh();
    }
  };

  // Category CRUD handlers
  const handleOpenCreateCat = () => {
    setEditingCat(null);
    setCatForm({
      name: '',
      slug: '',
      description: '',
      imageUrl: '/media/p/birdcage-1.jpg',
      sortOrder: categories.length + 1,
    });
    setIsCatModalOpen(true);
  };

  const handleOpenEditCat = (cat: Category) => {
    setEditingCat(cat);
    setCatForm({
      name: cat.name,
      slug: cat.slug,
      description: cat.description,
      imageUrl: cat.imageUrl,
      sortOrder: cat.sortOrder,
    });
    setIsCatModalOpen(true);
  };

  const handleSaveCat = (e: React.FormEvent) => {
    e.preventDefault();
    const slug =
      catForm.slug.trim() ||
      catForm.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)+/g, '');

    const payload = {
      ...catForm,
      slug,
      sortOrder: Number(catForm.sortOrder),
    };

    if (editingCat) {
      store.updateCategory(editingCat.id, payload);
    } else {
      store.createCategory(payload);
    }
    refresh();
    setIsCatModalOpen(false);
  };

  const handleDeleteCat = (id: string) => {
    if (confirm('Delete this category?')) {
      store.deleteCategory(id);
      refresh();
    }
  };

  const openMediaPicker = (mode: 'photo' | 'video', cb: (url: string) => void) => {
    setPickerMode(mode);
    setPickerCallback(() => cb);
    setPickerOpen(true);
  };

  return (
    <div className="space-y-8">
      {/* Header & Tabs */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs uppercase tracking-widest text-terracotta font-semibold">
            Taxonomy &amp; Curatorial Capsules
          </span>
          <h1 className="font-serif text-2xl sm:text-3xl font-medium text-charcoal mt-1">
            Collections &amp; Categories
          </h1>
        </div>

        <div className="flex items-center space-x-2">
          <div className="flex bg-ivory-50 p-1 rounded-2xl border border-parchment text-xs">
            <button
              onClick={() => setActiveTab('collections')}
              className={`px-4 py-2 rounded-xl font-semibold flex items-center space-x-1.5 transition-all ${
                activeTab === 'collections'
                  ? 'bg-brown text-ivory-50 shadow-xs'
                  : 'text-charcoal/70 hover:text-charcoal'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>Collections ({collections.length})</span>
            </button>
            <button
              onClick={() => setActiveTab('categories')}
              className={`px-4 py-2 rounded-xl font-semibold flex items-center space-x-1.5 transition-all ${
                activeTab === 'categories'
                  ? 'bg-brown text-ivory-50 shadow-xs'
                  : 'text-charcoal/70 hover:text-charcoal'
              }`}
            >
              <Tag className="w-3.5 h-3.5" />
              <span>Categories ({categories.length})</span>
            </button>
          </div>

          {activeTab === 'collections' ? (
            <button
              onClick={handleOpenCreateCol}
              className="px-4 py-2.5 rounded-xl bg-terracotta text-white font-semibold text-xs uppercase tracking-wider hover:bg-terracotta-dark transition-colors flex items-center space-x-1.5 shadow-sm"
            >
              <Plus className="w-4 h-4" />
              <span>New Collection</span>
            </button>
          ) : (
            <button
              onClick={handleOpenCreateCat}
              className="px-4 py-2.5 rounded-xl bg-terracotta text-white font-semibold text-xs uppercase tracking-wider hover:bg-terracotta-dark transition-colors flex items-center space-x-1.5 shadow-sm"
            >
              <Plus className="w-4 h-4" />
              <span>New Category</span>
            </button>
          )}
        </div>
      </div>

      {/* TAB 1: COLLECTIONS */}
      {activeTab === 'collections' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {collections.map((col) => (
            <div
              key={col.id}
              className="bg-ivory-50 rounded-3xl border border-parchment p-6 shadow-craft space-y-4 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="relative aspect-[16/9] rounded-2xl overflow-hidden bg-parchment border border-parchment">
                  <Image src={col.imageUrl} alt={col.title} fill sizes="500px" className="object-cover" />
                  <div className="absolute top-3 right-3 flex space-x-1.5">
                    <button
                      onClick={() => handleOpenEditCol(col)}
                      className="p-2 rounded-xl bg-white/90 hover:bg-white text-charcoal shadow"
                      title="Edit Collection"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => handleDeleteCol(col.id)}
                      className="p-2 rounded-xl bg-white/90 hover:bg-red-50 text-red-600 shadow"
                      title="Delete Collection"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
                <div>
                  <span className="text-[10px] uppercase tracking-wider text-terracotta font-bold">
                    {col.subtitle}
                  </span>
                  <h3 className="font-serif text-xl font-medium text-charcoal">{col.title}</h3>
                  <p className="text-xs text-charcoal/70 mt-1 leading-relaxed font-light">
                    {col.editorialStory}
                  </p>
                </div>
              </div>

              <div className="pt-3 border-t border-parchment flex items-center justify-between text-xs">
                <Link
                  href={`/collections/${col.slug}`}
                  target="_blank"
                  className="text-terracotta font-semibold hover:underline flex items-center space-x-1"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>View Live Capsule</span>
                </Link>
                <span className="text-charcoal/50 font-mono text-[11px]">/collections/{col.slug}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TAB 2: CATEGORIES */}
      {activeTab === 'categories' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat) => (
            <div
              key={cat.id}
              className="bg-ivory-50 rounded-3xl border border-parchment p-5 shadow-craft flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-parchment border border-parchment">
                  <Image src={cat.imageUrl} alt={cat.name} fill sizes="320px" className="object-cover" />
                </div>
                <div>
                  <span className="text-[10px] font-mono text-terracotta font-semibold">
                    ID: {cat.id}
                  </span>
                  <h3 className="font-serif text-lg font-medium text-charcoal">{cat.name}</h3>
                  <p className="text-xs text-charcoal/70 mt-1 font-light leading-relaxed">
                    {cat.description}
                  </p>
                </div>
              </div>

              <div className="pt-3 border-t border-parchment flex items-center justify-between text-xs">
                <button
                  onClick={() => handleOpenEditCat(cat)}
                  className="px-3 py-1.5 rounded-xl bg-white border border-parchment hover:border-brown font-semibold flex items-center space-x-1"
                >
                  <Edit2 className="w-3 h-3" />
                  <span>Edit</span>
                </button>
                <button
                  onClick={() => handleDeleteCat(cat.id)}
                  className="p-1.5 rounded-xl border border-red-200 text-red-600 hover:bg-red-50"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* COLLECTION CREATE/EDIT MODAL */}
      {isColModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-charcoal/70 backdrop-blur-sm">
          <div className="bg-ivory-50 rounded-3xl border border-parchment shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6 sm:p-8 space-y-5 text-xs">
            <div className="flex items-center justify-between border-b border-parchment pb-3">
              <h3 className="font-serif text-2xl text-charcoal font-medium">
                {editingCol ? `Edit ${editingCol.title}` : 'Create New Collection Capsule'}
              </h3>
              <button onClick={() => setIsColModalOpen(false)} className="p-1.5 text-charcoal/60">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveCol} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-charcoal mb-1">Collection Title *</label>
                  <input
                    type="text"
                    required
                    value={colForm.title}
                    onChange={(e) => setColForm({ ...colForm, title: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-white border border-parchment"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-charcoal mb-1">Subtitle / Eyebrow *</label>
                  <input
                    type="text"
                    required
                    value={colForm.subtitle}
                    onChange={(e) => setColForm({ ...colForm, subtitle: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-white border border-parchment"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-charcoal mb-1">URL Slug</label>
                  <input
                    type="text"
                    value={colForm.slug}
                    onChange={(e) => setColForm({ ...colForm, slug: e.target.value })}
                    placeholder="auto-generated"
                    className="w-full px-3 py-2 rounded-xl bg-white border border-parchment font-mono"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-charcoal mb-1">Sort Order</label>
                  <input
                    type="number"
                    value={colForm.sortOrder}
                    onChange={(e) => setColForm({ ...colForm, sortOrder: Number(e.target.value) })}
                    className="w-full px-3 py-2 rounded-xl bg-white border border-parchment"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-charcoal mb-1">Short Description</label>
                <input
                  type="text"
                  value={colForm.description}
                  onChange={(e) => setColForm({ ...colForm, description: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-white border border-parchment"
                />
              </div>

              <div>
                <label className="block font-semibold text-charcoal mb-1">Editorial Story Narrative</label>
                <textarea
                  rows={3}
                  value={colForm.editorialStory}
                  onChange={(e) => setColForm({ ...colForm, editorialStory: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-white border border-parchment"
                />
              </div>

              <div className="space-y-3 p-4 rounded-2xl bg-white border border-parchment">
                <div>
                  <label className="block font-semibold text-charcoal mb-1">Primary Card Image</label>
                  <div className="flex space-x-2">
                    <input
                      type="text"
                      value={colForm.imageUrl}
                      onChange={(e) => setColForm({ ...colForm, imageUrl: e.target.value })}
                      className="flex-1 px-3 py-2 rounded-xl bg-ivory-50 border border-parchment font-mono text-[11px]"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        openMediaPicker('photo', (url) => setColForm((p) => ({ ...p, imageUrl: url })))
                      }
                      className="px-3 py-2 rounded-xl bg-brown text-ivory-50 font-semibold flex items-center space-x-1"
                    >
                      <ImageIcon className="w-3.5 h-3.5" />
                      <span>Pick Photo</span>
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block font-semibold text-charcoal mb-1">Hero Banner Image</label>
                  <div className="flex space-x-2">
                    <input
                      type="text"
                      value={colForm.bannerUrl}
                      onChange={(e) => setColForm({ ...colForm, bannerUrl: e.target.value })}
                      className="flex-1 px-3 py-2 rounded-xl bg-ivory-50 border border-parchment font-mono text-[11px]"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        openMediaPicker('photo', (url) => setColForm((p) => ({ ...p, bannerUrl: url })))
                      }
                      className="px-3 py-2 rounded-xl bg-brown text-ivory-50 font-semibold flex items-center space-x-1"
                    >
                      <ImageIcon className="w-3.5 h-3.5" />
                      <span>Pick Banner</span>
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block font-semibold text-charcoal mb-1">Optional Video Reel</label>
                  <div className="flex space-x-2">
                    <input
                      type="text"
                      value={colForm.videoUrl}
                      onChange={(e) => setColForm({ ...colForm, videoUrl: e.target.value })}
                      className="flex-1 px-3 py-2 rounded-xl bg-ivory-50 border border-parchment font-mono text-[11px]"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        openMediaPicker('video', (url) => setColForm((p) => ({ ...p, videoUrl: url })))
                      }
                      className="px-3 py-2 rounded-xl bg-terracotta text-white font-semibold flex items-center space-x-1"
                    >
                      <Film className="w-3.5 h-3.5" />
                      <span>Pick Video</span>
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex justify-end space-x-3 pt-3 border-t border-parchment">
                <button
                  type="button"
                  onClick={() => setIsColModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-parchment bg-white font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-terracotta text-white font-semibold hover:bg-terracotta-dark"
                >
                  Save Collection
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* CATEGORY CREATE/EDIT MODAL */}
      {isCatModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-charcoal/70 backdrop-blur-sm">
          <div className="bg-ivory-50 rounded-3xl border border-parchment shadow-2xl w-full max-w-lg p-6 sm:p-8 space-y-5 text-xs">
            <div className="flex items-center justify-between border-b border-parchment pb-3">
              <h3 className="font-serif text-2xl text-charcoal font-medium">
                {editingCat ? `Edit ${editingCat.name}` : 'Create Product Category'}
              </h3>
              <button onClick={() => setIsCatModalOpen(false)} className="p-1.5 text-charcoal/60">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveCat} className="space-y-4">
              <div>
                <label className="block font-semibold text-charcoal mb-1">Category Name *</label>
                <input
                  type="text"
                  required
                  value={catForm.name}
                  onChange={(e) => setCatForm({ ...catForm, name: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-white border border-parchment"
                />
              </div>

              <div>
                <label className="block font-semibold text-charcoal mb-1">Description</label>
                <textarea
                  rows={3}
                  value={catForm.description}
                  onChange={(e) => setCatForm({ ...catForm, description: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-white border border-parchment"
                />
              </div>

              <div>
                <label className="block font-semibold text-charcoal mb-1">Category Image</label>
                <div className="flex space-x-2">
                  <input
                    type="text"
                    value={catForm.imageUrl}
                    onChange={(e) => setCatForm({ ...catForm, imageUrl: e.target.value })}
                    className="flex-1 px-3 py-2 rounded-xl bg-white border border-parchment font-mono text-[11px]"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      openMediaPicker('photo', (url) => setCatForm((p) => ({ ...p, imageUrl: url })))
                    }
                    className="px-3 py-2 rounded-xl bg-brown text-ivory-50 font-semibold flex items-center space-x-1"
                  >
                    <ImageIcon className="w-3.5 h-3.5" />
                    <span>Pick Photo</span>
                  </button>
                </div>
              </div>

              <div className="flex justify-end space-x-3 pt-3 border-t border-parchment">
                <button
                  type="button"
                  onClick={() => setIsCatModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-parchment bg-white font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-terracotta text-white font-semibold hover:bg-terracotta-dark"
                >
                  Save Category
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
