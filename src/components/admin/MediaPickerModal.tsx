'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { X, Image as ImageIcon, Film, Upload, Check, Link as LinkIcon } from 'lucide-react';
import { STUDIO_MEDIA_LIBRARY } from '@/lib/data/initialData';

interface MediaPickerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelect: (url: string) => void;
  mode?: 'photo' | 'video' | 'both';
  title?: string;
  currentValue?: string;
}

export const MediaPickerModal: React.FC<MediaPickerModalProps> = ({
  isOpen,
  onClose,
  onSelect,
  mode = 'photo',
  title = 'Select Studio Media Asset',
  currentValue = '',
}) => {
  const [activeTab, setActiveTab] = useState<'photos' | 'videos' | 'upload'>(
    mode === 'video' ? 'videos' : 'photos'
  );
  const [customUrl, setCustomUrl] = useState(currentValue);
  const [searchQuery, setSearchQuery] = useState('');

  if (!isOpen) return null;

  const filteredPhotos = STUDIO_MEDIA_LIBRARY.photos.filter(
    (p) =>
      p.label.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.url.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredVideos = STUDIO_MEDIA_LIBRARY.videos.filter(
    (v) =>
      v.label.toLowerCase().includes(searchQuery.toLowerCase()) ||
      v.url.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onSelect(reader.result);
        onClose();
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-[70] flex items-end sm:items-center justify-center p-0 sm:p-4 bg-charcoal/75 backdrop-blur-sm"
    >
      <div className="bg-ivory-50 rounded-t-3xl sm:rounded-3xl border border-parchment shadow-2xl w-full max-w-4xl max-h-[92dvh] flex flex-col overflow-hidden text-xs pb-safe">
        {/* Top Bar */}
        <div className="p-4 sm:p-6 border-b border-parchment flex items-center justify-between gap-3 bg-ivory-100">
          <div className="min-w-0">
            <span className="text-[10px] uppercase tracking-widest text-terracotta font-bold block">
              Atelier Media Library
            </span>
            <h3 className="font-serif text-lg sm:text-xl text-charcoal font-medium truncate">{title}</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close media picker"
            className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-full hover:bg-parchment/60 text-charcoal/70 flex-shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Mode Tabs & Filter */}
        <div className="px-4 sm:px-6 py-3 border-b border-parchment flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 bg-white">
          <div className="flex items-center gap-2 overflow-x-auto scrollbar-none whitespace-nowrap max-w-full">
            {(mode === 'photo' || mode === 'both') && (
              <button
                type="button"
                onClick={() => setActiveTab('photos')}
                className={`flex-shrink-0 min-h-[38px] px-3.5 py-1.5 rounded-xl font-semibold flex items-center space-x-1.5 transition-colors ${
                  activeTab === 'photos'
                    ? 'bg-brown text-ivory-50'
                    : 'bg-parchment/40 text-charcoal/70 hover:text-charcoal'
                }`}
              >
                <ImageIcon className="w-3.5 h-3.5" />
                <span>Photos ({STUDIO_MEDIA_LIBRARY.photos.length})</span>
              </button>
            )}
            {(mode === 'video' || mode === 'both') && (
              <button
                type="button"
                onClick={() => setActiveTab('videos')}
                className={`flex-shrink-0 min-h-[38px] px-3.5 py-1.5 rounded-xl font-semibold flex items-center space-x-1.5 transition-colors ${
                  activeTab === 'videos'
                    ? 'bg-brown text-ivory-50'
                    : 'bg-parchment/40 text-charcoal/70 hover:text-charcoal'
                }`}
              >
                <Film className="w-3.5 h-3.5" />
                <span>Videos ({STUDIO_MEDIA_LIBRARY.videos.length})</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => setActiveTab('upload')}
              className={`flex-shrink-0 min-h-[38px] px-3.5 py-1.5 rounded-xl font-semibold flex items-center space-x-1.5 transition-colors ${
                activeTab === 'upload'
                  ? 'bg-brown text-ivory-50'
                  : 'bg-parchment/40 text-charcoal/70 hover:text-charcoal'
              }`}
            >
              <Upload className="w-3.5 h-3.5" />
              <span>Upload / URL</span>
            </button>
          </div>

          {activeTab !== 'upload' && (
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter studio media..."
              className="w-full sm:w-52 min-h-[40px] px-3 py-1.5 rounded-xl border border-parchment bg-ivory-50 focus:outline-none focus:border-terracotta"
            />
          )}
        </div>

        {/* Media Content Grid */}
        <div className="p-4 sm:p-6 overflow-y-auto flex-1">
          {activeTab === 'photos' && (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-4">
              {filteredPhotos.map((photo) => {
                const isSelected = currentValue === photo.url;
                return (
                  <button
                    type="button"
                    key={photo.url}
                    onClick={() => {
                      onSelect(photo.url);
                      onClose();
                    }}
                    className={`group text-left rounded-2xl overflow-hidden border transition-all flex flex-col ${
                      isSelected
                        ? 'border-terracotta ring-2 ring-terracotta/30 bg-white'
                        : 'border-parchment hover:border-brown bg-white'
                    }`}
                  >
                    <div className="relative aspect-[4/5] w-full bg-parchment overflow-hidden">
                      <Image
                        src={photo.url}
                        alt={photo.label}
                        fill
                        sizes="200px"
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      {isSelected && (
                        <div className="absolute top-2 right-2 w-6 h-6 rounded-full bg-terracotta text-white flex items-center justify-center shadow">
                          <Check className="w-3.5 h-3.5" />
                        </div>
                      )}
                    </div>
                    <div className="p-2.5">
                      <span className="font-medium text-charcoal block truncate text-[11px]">
                        {photo.label}
                      </span>
                      <span className="font-mono text-[9px] text-charcoal/50 block truncate">
                        {photo.url}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          )}

          {activeTab === 'videos' && (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
              {filteredVideos.map((vid) => {
                const isSelected = currentValue === vid.url;
                return (
                  <button
                    type="button"
                    key={vid.url}
                    onClick={() => {
                      onSelect(vid.url);
                      onClose();
                    }}
                    className={`group text-left rounded-2xl overflow-hidden border transition-all flex flex-col ${
                      isSelected
                        ? 'border-terracotta ring-2 ring-terracotta/30 bg-white'
                        : 'border-parchment hover:border-brown bg-white'
                    }`}
                  >
                    <div className="relative aspect-[4/5] w-full bg-brown overflow-hidden">
                      <video
                        src={vid.url}
                        poster={vid.poster}
                        muted
                        loop
                        playsInline
                        onMouseEnter={(e) => e.currentTarget.play().catch(() => {})}
                        onMouseLeave={(e) => e.currentTarget.pause()}
                        className="w-full h-full object-cover"
                      />
                      <span className="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-brown/80 text-ivory-50 text-[9px] uppercase tracking-wider">
                        <span className="hidden sm:inline">Hover to Preview</span>
                        <span className="sm:hidden">Tap to Select</span>
                      </span>
                      {isSelected && (
                        <div className="absolute top-2 right-2 w-6 h-6 rounded-full bg-terracotta text-white flex items-center justify-center shadow">
                          <Check className="w-3.5 h-3.5" />
                        </div>
                      )}
                    </div>
                    <div className="p-2.5">
                      <span className="font-medium text-charcoal block truncate text-[11px]">
                        {vid.label}
                      </span>
                      <span className="font-mono text-[9px] text-charcoal/50 block truncate">
                        {vid.url}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          )}

          {activeTab === 'upload' && (
            <div className="max-w-lg mx-auto space-y-5 py-2 sm:py-4">
              {/* Upload File From Device */}
              <div className="p-5 sm:p-6 rounded-2xl border-2 border-dashed border-parchment-dark bg-white text-center space-y-3">
                <Upload className="w-8 h-8 text-terracotta mx-auto" />
                <div>
                  <h4 className="font-serif text-base font-medium text-charcoal">
                    Upload Image File from Device
                  </h4>
                  <p className="text-[11px] text-charcoal/60 mt-0.5">
                    Select any JPG, PNG, or WEBP photo from your phone or computer.
                  </p>
                </div>
                <label className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-xl bg-brown text-ivory-50 font-semibold cursor-pointer hover:bg-terracotta transition-colors">
                  <span>Choose Image File</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                </label>
              </div>

              {/* Or Paste Direct URL */}
              <div className="p-4 sm:p-5 rounded-2xl border border-parchment bg-white space-y-3">
                <div className="flex items-center space-x-2 font-semibold text-charcoal">
                  <LinkIcon className="w-4 h-4 text-terracotta" />
                  <span>Or Enter Media Path / External URL</span>
                </div>
                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="text"
                    value={customUrl}
                    onChange={(e) => setCustomUrl(e.target.value)}
                    placeholder="/media/p/bird-stole-1.jpg or https://..."
                    className="flex-1 min-w-0 min-h-[44px] px-3 py-2 rounded-xl border border-parchment bg-ivory-50 font-mono text-[11px]"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      if (customUrl.trim()) {
                        onSelect(customUrl.trim());
                        onClose();
                      }
                    }}
                    className="min-h-[44px] px-4 py-2 rounded-xl bg-terracotta text-white font-semibold hover:bg-terracotta-dark flex-shrink-0"
                  >
                    Use URL
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
