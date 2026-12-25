'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Plus,
  Search,
  Edit2,
  Trash2,
  X,
  Eye,
  Image as ImageIcon,
  Film,
  Layers,
} from 'lucide-react';
import { store } from '@/lib/store';
import { Product, ProductVariant, Category, Collection } from '@/types';
import { MediaPickerModal } from '@/components/admin/MediaPickerModal';

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [collections, setCollections] = useState<Collection[]>([]);
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  // Media picker state
  const [pickerOpen, setPickerOpen] = useState(false);
  const [pickerMode, setPickerMode] = useState<'photo' | 'video'>('photo');
  const [pickerTarget, setPickerTarget] = useState<'add-image' | 'video' | number>('add-image');

  // Form State
  const [formData, setFormData] = useState({
    name: '',
    slug: '',
    sku: '',
    shortDescription: '',
    description: '',
    price: 6800,
    salePrice: 0,
    categoryId: 'cat-dupattas',
    collectionId: 'col-madhubani-reverie',
    craftType: 'Madhubani Painting',
    regionProvenance: 'Mithila Atelier, Bihar',
    material: '100% Handloom Tussar Silk with Natural Earth Pigments',
    artisanNotes: 'Freehand Kachni nib and brush work by a master Mithila artist.',
    dimensions: '26 inches x 84 inches',
    careInstructions: 'Dry clean only. Store wrapped in unbleached muslin.',
    stock: 6,
    isFeatured: true,
    isBestseller: true,
    isPublished: true,
    images: ['/media/p/bird-stole-1.jpg'] as string[],
    videoUrl: '/media/v/bird-stole.mp4',
    variants: [] as ProductVariant[],
  });

  const refreshData = () => {
    setProducts(store.getProducts());
    setCategories(store.getCategories());
    setCollections(store.getCollections());
  };

  useEffect(() => {
    refreshData();
    window.addEventListener('tantukala-store-updated', refreshData);
    return () => window.removeEventListener('tantukala-store-updated', refreshData);
  }, []);

  const handleOpenCreate = () => {
    const defaultCat = categories[0]?.id || 'cat-dupattas';
    const defaultCol = collections[0]?.id || 'col-madhubani-reverie';
    const sku = `TK-${Math.floor(100 + Math.random() * 900)}`;
    setEditingProduct(null);
    setFormData({
      name: '',
      slug: '',
      sku,
      shortDescription: '',
      description: '',
      price: 6800,
      salePrice: 5900,
      categoryId: defaultCat,
      collectionId: defaultCol,
      craftType: 'Madhubani Painting',
      regionProvenance: 'Mithila Atelier, Bihar',
      material: '100% Pure Handloom Tussar Silk',
      artisanNotes: 'Painted freehand in our Mithila studio.',
      dimensions: '26 inches x 84 inches',
      careInstructions: 'Dry clean only. Store wrapped in breathable cotton muslin.',
      stock: 6,
      isFeatured: true,
      isBestseller: true,
      isPublished: true,
      images: ['/media/p/bird-stole-1.jpg'],
      videoUrl: '/media/v/bird-stole.mp4',
      variants: [
        {
          id: `v-${Date.now()}`,
          name: 'Oat Cream & Moss Edition',
          sku: `${sku}-OAT`,
          colorName: 'Oat & Moss',
          colorHex: '#7C7A4D',
          stock: 6,
        },
      ],
    });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (product: Product) => {
    setEditingProduct(product);
    setFormData({
      name: product.name,
      slug: product.slug,
      sku: product.sku,
      shortDescription: product.shortDescription,
      description: product.description,
      price: product.price,
      salePrice: product.salePrice || 0,
      categoryId: product.categoryId,
      collectionId: product.collectionId,
      craftType: product.craftType,
      regionProvenance: product.regionProvenance,
      material: product.material,
      artisanNotes: product.artisanNotes,
      dimensions: product.dimensions,
      careInstructions: product.careInstructions,
      stock: product.stock,
      isFeatured: product.isFeatured,
      isBestseller: product.isBestseller,
      isPublished: product.isPublished,
      images: product.images.length > 0 ? [...product.images] : ['/media/p/bird-stole-1.jpg'],
      videoUrl: product.videoUrl || '',
      variants: product.variants ? [...product.variants] : [],
    });
    setIsModalOpen(true);
  };

  const handleDelete = (id: string) => {
    if (confirm('Delete this product permanently from the catalogue?')) {
      store.deleteProduct(id);
      refreshData();
    }
  };

  const handleQuickToggle = (prod: Product, field: 'isPublished' | 'isFeatured' | 'isBestseller') => {
    store.updateProduct(prod.id, { [field]: !prod[field] });
    refreshData();
  };

  const handleQuickStockChange = (prod: Product, delta: number) => {
    store.updateProduct(prod.id, { stock: Math.max(0, prod.stock + delta) });
    refreshData();
  };

  const handleAddVariant = () => {
    setFormData((prev) => ({
      ...prev,
      variants: [
        ...prev.variants,
        {
          id: `v-${Date.now()}-${prev.variants.length}`,
          name: 'New Variant Edition',
          sku: `${prev.sku}-V${prev.variants.length + 1}`,
          colorName: 'Earth Clay',
          colorHex: '#B96548',
          stock: 3,
        },
      ],
    }));
  };

  const handleUpdateVariant = (idx: number, updates: Partial<ProductVariant>) => {
    setFormData((prev) => {
      const next = [...prev.variants];
      next[idx] = { ...next[idx], ...updates };
      return { ...prev, variants: next };
    });
  };

  const handleRemoveVariant = (idx: number) => {
    setFormData((prev) => ({
      ...prev,
      variants: prev.variants.filter((_, i) => i !== idx),
    }));
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();

    const slug =
      formData.slug.trim() ||
      formData.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)+/g, '');

    const catObj = categories.find((c) => c.id === formData.categoryId);
    const colObj = collections.find((c) => c.id === formData.collectionId);

    const payload = {
      name: formData.name,
      slug,
      sku: formData.sku,
      shortDescription: formData.shortDescription,
      description: formData.description,
      price: Number(formData.price),
      salePrice: formData.salePrice > 0 ? Number(formData.salePrice) : undefined,
      categoryId: formData.categoryId,
      categoryName: catObj?.name || 'Artisanal Dupattas & Stoles',
      collectionId: formData.collectionId,
      collectionName: colObj?.title || 'Vriksha & Jharokha Stoles',
      craftType: formData.craftType,
      regionProvenance: formData.regionProvenance,
      material: formData.material,
      artisanNotes: formData.artisanNotes,
      dimensions: formData.dimensions,
      careInstructions: formData.careInstructions,
      stock: Number(formData.stock),
      isFeatured: formData.isFeatured,
      isBestseller: formData.isBestseller,
      isPublished: formData.isPublished,
      images: formData.images.length > 0 ? formData.images : ['/media/p/bird-stole-1.jpg'],
      videoUrl: formData.videoUrl.trim() || undefined,
      variants: formData.variants,
    };

    if (editingProduct) {
      store.updateProduct(editingProduct.id, payload);
    } else {
      store.createProduct(payload);
    }

    refreshData();
    setIsModalOpen(false);
  };

  const filtered = products.filter((p) => {
    if (selectedCategory !== 'all' && p.categoryId !== selectedCategory) return false;
    if (search.trim()) {
      const q = search.toLowerCase();
      return (
        p.name.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q) ||
        p.craftType.toLowerCase().includes(q)
      );
    }
    return true;
  });

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs uppercase tracking-widest text-terracotta font-semibold">
            Catalog, Media Galleries &amp; Variants
          </span>
          <h1 className="font-serif text-2xl sm:text-3xl font-medium text-charcoal mt-1">
            Products &amp; Inventory ({products.length})
          </h1>
        </div>

        <button
          onClick={handleOpenCreate}
          className="w-full sm:w-auto min-h-[44px] px-5 py-2.5 rounded-xl bg-terracotta text-white font-semibold text-xs uppercase tracking-wider hover:bg-terracotta-dark transition-colors flex items-center justify-center space-x-1.5 shadow-sm"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Product</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-ivory-50 rounded-2xl border border-parchment p-3.5 sm:p-4 shadow-sm flex flex-col sm:flex-row gap-3 sm:gap-4 items-center justify-between">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-charcoal/40 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by title, SKU, or craft..."
            className="w-full min-h-[44px] text-xs pl-9 pr-4 py-2 rounded-xl bg-white border border-parchment focus:outline-none focus:border-terracotta"
          />
        </div>

        <div className="flex items-center space-x-2 w-full sm:w-auto">
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="min-h-[44px] text-xs px-3 py-2 rounded-xl bg-white border border-parchment focus:outline-none focus:border-terracotta w-full sm:w-auto"
          >
            <option value="all">All Categories ({products.length})</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Products Table */}
      <div className="bg-ivory-50 rounded-2xl sm:rounded-3xl border border-parchment shadow-craft overflow-hidden p-4 sm:p-8">
        <div
          role="region"
          tabIndex={0}
          aria-label="Products inventory table"
          className="overflow-x-auto -mx-4 px-4 sm:mx-0 sm:px-0"
        >
          <table className="w-full min-w-[760px] text-left text-xs text-charcoal">
            <thead className="bg-parchment/40 text-charcoal/60 uppercase tracking-wider text-[10px]">
              <tr>
                <th className="p-3">Piece &amp; Media</th>
                <th className="p-3">SKU &amp; Category</th>
                <th className="p-3">Price</th>
                <th className="p-3">Stock Control</th>
                <th className="p-3">Visibility &amp; Badges</th>
                <th className="p-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-parchment/60">
              {filtered.map((prod) => (
                <tr key={prod.id} className="hover:bg-white/60 transition-colors">
                  <td className="p-3">
                    <div className="flex items-center space-x-3">
                      <div className="relative w-12 h-14 rounded-lg overflow-hidden bg-parchment border border-parchment flex-shrink-0">
                        <Image
                          src={prod.images[0] || '/media/p/bird-stole-1.jpg'}
                          alt={prod.name}
                          fill
                          sizes="48px"
                          className="object-cover"
                        />
                      </div>
                      <div className="min-w-0 max-w-xs">
                        <h4 className="font-serif font-medium text-charcoal truncate">{prod.name}</h4>
                        <div className="flex items-center space-x-2 text-[10px] text-charcoal/55 mt-0.5">
                          <span>{prod.images.length} photos</span>
                          {prod.videoUrl && (
                            <span className="text-terracotta font-semibold flex items-center space-x-0.5">
                              <Film className="w-2.5 h-2.5" />
                              <span>Hover Video</span>
                            </span>
                          )}
                          <span>• {prod.variants?.length || 0} variants</span>
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="p-3">
                    <span className="font-mono text-[11px] font-bold text-charcoal block">{prod.sku}</span>
                    <span className="text-[10px] text-charcoal/55">{prod.categoryName}</span>
                  </td>
                  <td className="p-3 whitespace-nowrap">
                    <span className="font-serif font-bold text-charcoal">
                      ₹{(prod.salePrice ?? prod.price).toLocaleString('en-IN')}
                    </span>
                    {prod.salePrice && (
                      <span className="text-[10px] text-charcoal/40 line-through block">
                        ₹{prod.price.toLocaleString('en-IN')}
                      </span>
                    )}
                  </td>
                  <td className="p-3">
                    <div className="flex items-center space-x-1.5">
                      <button
                        type="button"
                        onClick={() => handleQuickStockChange(prod, -1)}
                        className="w-8 h-8 rounded-lg border border-parchment bg-white hover:bg-parchment/50 flex items-center justify-center font-bold"
                      >
                        -
                      </button>
                      <span
                        className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${
                          prod.stock <= 4 ? 'bg-red-100 text-red-700' : 'bg-forest/15 text-forest'
                        }`}
                      >
                        {prod.stock}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleQuickStockChange(prod, 1)}
                        className="w-8 h-8 rounded-lg border border-parchment bg-white hover:bg-parchment/50 flex items-center justify-center font-bold"
                      >
                        +
                      </button>
                    </div>
                  </td>
                  <td className="p-3">
                    <div className="flex flex-wrap gap-1.5">
                      <button
                        type="button"
                        onClick={() => handleQuickToggle(prod, 'isPublished')}
                        className={`px-2.5 py-1 rounded-full text-[10px] font-semibold transition-colors ${
                          prod.isPublished
                            ? 'bg-forest/15 text-forest'
                            : 'bg-charcoal/10 text-charcoal/50'
                        }`}
                      >
                        {prod.isPublished ? 'Published' : 'Draft'}
                      </button>
                      <button
                        type="button"
                        onClick={() => handleQuickToggle(prod, 'isFeatured')}
                        className={`px-2.5 py-1 rounded-full text-[10px] font-semibold transition-colors ${
                          prod.isFeatured
                            ? 'bg-terracotta/15 text-terracotta'
                            : 'bg-charcoal/10 text-charcoal/50'
                        }`}
                      >
                        Featured
                      </button>
                      <button
                        type="button"
                        onClick={() => handleQuickToggle(prod, 'isBestseller')}
                        className={`px-2.5 py-1 rounded-full text-[10px] font-semibold transition-colors ${
                          prod.isBestseller
                            ? 'bg-turmeric/25 text-brown'
                            : 'bg-charcoal/10 text-charcoal/50'
                        }`}
                      >
                        Bestseller
                      </button>
                    </div>
                  </td>
                  <td className="p-3 text-right">
                    <div className="flex items-center justify-end space-x-1.5">
                      <Link
                        href={`/product/${prod.slug}`}
                        target="_blank"
                        className="min-w-[36px] min-h-[36px] flex items-center justify-center rounded-lg border border-parchment bg-white hover:bg-parchment/60 text-charcoal/70"
                        title="View Live Store Page"
                      >
                        <Eye className="w-3.5 h-3.5" />
                      </Link>
                      <button
                        onClick={() => handleOpenEdit(prod)}
                        className="min-w-[36px] min-h-[36px] flex items-center justify-center rounded-lg border border-parchment bg-white hover:bg-parchment/60 text-charcoal/70"
                        title="Edit Product"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleDelete(prod.id)}
                        className="min-w-[36px] min-h-[36px] flex items-center justify-center rounded-lg border border-red-200 bg-white hover:bg-red-50 text-red-600"
                        title="Delete Product"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal Form for Add/Edit Product */}
      {isModalOpen && (
        <div
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsModalOpen(false);
          }}
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-charcoal/70 backdrop-blur-sm overflow-y-auto"
        >
          <div className="bg-ivory-50 rounded-t-3xl sm:rounded-3xl border border-parchment shadow-2xl w-full max-w-4xl max-h-[92dvh] overflow-y-auto p-4 sm:p-10 pb-safe space-y-5 sm:space-y-6">
            <div className="flex items-center justify-between gap-3 border-b border-parchment pb-4">
              <div className="min-w-0">
                <span className="text-xs uppercase tracking-widest text-terracotta font-bold">
                  {editingProduct ? 'Update Product Dossier' : 'New Product Entry'}
                </span>
                <h3 className="font-serif text-xl sm:text-2xl text-charcoal font-medium truncate">
                  {editingProduct ? editingProduct.name : 'Add Handcrafted Piece'}
                </h3>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-full text-charcoal/60 hover:text-charcoal hover:bg-parchment/50 flex-shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-6 text-xs">
              {/* Basic Info */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="sm:col-span-2">
                  <label className="block font-semibold text-charcoal mb-1">Product Title *</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-xl bg-white border border-parchment focus:outline-none focus:border-terracotta"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-charcoal mb-1">SKU Code *</label>
                  <input
                    type="text"
                    required
                    value={formData.sku}
                    onChange={(e) => setFormData({ ...formData, sku: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-xl bg-white border border-parchment focus:outline-none focus:border-terracotta font-mono"
                  />
                </div>
              </div>

              {/* Category, Collection, Slug */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block font-semibold text-charcoal mb-1">Category *</label>
                  <select
                    value={formData.categoryId}
                    onChange={(e) => setFormData({ ...formData, categoryId: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-xl bg-white border border-parchment focus:outline-none focus:border-terracotta"
                  >
                    {categories.map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block font-semibold text-charcoal mb-1">Collection Capsule *</label>
                  <select
                    value={formData.collectionId}
                    onChange={(e) => setFormData({ ...formData, collectionId: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-xl bg-white border border-parchment focus:outline-none focus:border-terracotta"
                  >
                    {collections.map((col) => (
                      <option key={col.id} value={col.id}>
                        {col.title}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block font-semibold text-charcoal mb-1">URL Slug (auto if blank)</label>
                  <input
                    type="text"
                    value={formData.slug}
                    onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                    placeholder="auto-generated-from-title"
                    className="w-full px-3 py-2.5 rounded-xl bg-white border border-parchment focus:outline-none focus:border-terracotta font-mono text-[11px]"
                  />
                </div>
              </div>

              {/* Pricing & Stock */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block font-semibold text-charcoal mb-1">Regular Price (₹) *</label>
                  <input
                    type="number"
                    required
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })}
                    className="w-full px-3 py-2.5 rounded-xl bg-white border border-parchment focus:outline-none focus:border-terracotta"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-charcoal mb-1">Sale Price (₹, 0 = none)</label>
                  <input
                    type="number"
                    value={formData.salePrice}
                    onChange={(e) => setFormData({ ...formData, salePrice: Number(e.target.value) })}
                    className="w-full px-3 py-2.5 rounded-xl bg-white border border-parchment focus:outline-none focus:border-terracotta"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-charcoal mb-1">Total Inventory Units *</label>
                  <input
                    type="number"
                    required
                    value={formData.stock}
                    onChange={(e) => setFormData({ ...formData, stock: Number(e.target.value) })}
                    className="w-full px-3 py-2.5 rounded-xl bg-white border border-parchment focus:outline-none focus:border-terracotta"
                  />
                </div>
              </div>

              {/* Multi-Photo Gallery & Hover Video Picker */}
              <div className="p-4 sm:p-5 rounded-2xl bg-white border border-parchment space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                  <div>
                    <h4 className="font-serif text-base font-medium text-charcoal">
                      Product Photo Gallery &amp; Hover Video Reel
                    </h4>
                    <p className="text-[11px] text-charcoal/60">
                      First photo is the primary cover image. Hover video plays when a visitor hovers over the product card.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setPickerMode('photo');
                      setPickerTarget('add-image');
                      setPickerOpen(true);
                    }}
                    className="w-full sm:w-auto min-h-[42px] px-3.5 py-2 rounded-xl bg-brown text-ivory-50 font-semibold flex items-center justify-center space-x-1.5 hover:bg-terracotta transition-colors flex-shrink-0"
                  >
                    <ImageIcon className="w-3.5 h-3.5" />
                    <span>+ Add Photo</span>
                  </button>
                </div>

                {/* Current Gallery Thumbnails */}
                <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 gap-3">
                  {formData.images.map((imgUrl, idx) => (
                    <div
                      key={`${imgUrl}-${idx}`}
                      className="relative group rounded-xl overflow-hidden border border-parchment bg-parchment aspect-[4/5]"
                    >
                      <Image src={imgUrl} alt={`Gallery ${idx + 1}`} fill sizes="140px" className="object-cover" />
                      {idx === 0 && (
                        <span className="absolute top-1.5 left-1.5 px-2 py-0.5 rounded bg-brown/85 text-ivory-50 text-[9px] uppercase tracking-wider font-semibold">
                          Cover
                        </span>
                      )}
                      <div className="absolute inset-x-1.5 bottom-1.5 flex items-center justify-between gap-1 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
                        <button
                          type="button"
                          onClick={() => {
                            setPickerMode('photo');
                            setPickerTarget(idx);
                            setPickerOpen(true);
                          }}
                          className="min-h-[30px] px-2.5 py-1 rounded bg-white/95 text-charcoal text-[10px] font-semibold shadow"
                        >
                          Replace
                        </button>
                        {formData.images.length > 1 && (
                          <button
                            type="button"
                            onClick={() =>
                              setFormData((prev) => ({
                                ...prev,
                                images: prev.images.filter((_, i) => i !== idx),
                              }))
                            }
                            className="min-w-[30px] min-h-[30px] flex items-center justify-center rounded bg-red-600 text-white shadow"
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Hover Video Reel Row */}
                <div className="pt-3 border-t border-parchment">
                  <label className="block font-semibold text-charcoal mb-1.5">
                    Hover Video Reel (Plays on Mouse Hover)
                  </label>
                  <div className="flex flex-col sm:flex-row gap-2">
                    <input
                      type="text"
                      value={formData.videoUrl}
                      onChange={(e) => setFormData({ ...formData, videoUrl: e.target.value })}
                      placeholder="/media/v/bird-stole.mp4 (or leave empty)"
                      className="flex-1 min-w-0 min-h-[42px] px-3 py-2 rounded-xl bg-ivory-50 border border-parchment font-mono text-[11px]"
                    />
                    <div className="flex gap-2 flex-shrink-0">
                      <button
                        type="button"
                        onClick={() => {
                          setPickerMode('video');
                          setPickerTarget('video');
                          setPickerOpen(true);
                        }}
                        className="flex-1 sm:flex-none min-h-[42px] px-3.5 py-2 rounded-xl bg-terracotta text-white font-semibold flex items-center justify-center space-x-1.5 hover:bg-terracotta-dark"
                      >
                        <Film className="w-3.5 h-3.5" />
                        <span>Pick Video</span>
                      </button>
                      {formData.videoUrl && (
                        <button
                          type="button"
                          onClick={() => setFormData({ ...formData, videoUrl: '' })}
                          className="min-h-[42px] px-3 py-2 rounded-xl border border-parchment text-charcoal/60 hover:text-red-600"
                        >
                          Clear
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Craft Details */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block font-semibold text-charcoal mb-1">Craft Discipline</label>
                  <input
                    type="text"
                    value={formData.craftType}
                    onChange={(e) => setFormData({ ...formData, craftType: e.target.value })}
                    className="w-full min-h-[42px] px-3 py-2.5 rounded-xl bg-white border border-parchment focus:outline-none focus:border-terracotta"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-charcoal mb-1">Regional Provenance</label>
                  <input
                    type="text"
                    value={formData.regionProvenance}
                    onChange={(e) => setFormData({ ...formData, regionProvenance: e.target.value })}
                    className="w-full min-h-[42px] px-3 py-2.5 rounded-xl bg-white border border-parchment focus:outline-none focus:border-terracotta"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-charcoal mb-1">Dimensions</label>
                  <input
                    type="text"
                    value={formData.dimensions}
                    onChange={(e) => setFormData({ ...formData, dimensions: e.target.value })}
                    className="w-full min-h-[42px] px-3 py-2.5 rounded-xl bg-white border border-parchment focus:outline-none focus:border-terracotta"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-charcoal mb-1">Material Composition</label>
                  <input
                    type="text"
                    value={formData.material}
                    onChange={(e) => setFormData({ ...formData, material: e.target.value })}
                    className="w-full min-h-[42px] px-3 py-2.5 rounded-xl bg-white border border-parchment focus:outline-none focus:border-terracotta"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-charcoal mb-1">Care Instructions</label>
                  <input
                    type="text"
                    value={formData.careInstructions}
                    onChange={(e) => setFormData({ ...formData, careInstructions: e.target.value })}
                    className="w-full min-h-[42px] px-3 py-2.5 rounded-xl bg-white border border-parchment focus:outline-none focus:border-terracotta"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-charcoal mb-1">Short Summary Description</label>
                <input
                  type="text"
                  value={formData.shortDescription}
                  onChange={(e) => setFormData({ ...formData, shortDescription: e.target.value })}
                  className="w-full min-h-[42px] px-3 py-2.5 rounded-xl bg-white border border-parchment focus:outline-none focus:border-terracotta"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-charcoal mb-1">Full Editorial Narrative</label>
                  <textarea
                    rows={3}
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-xl bg-white border border-parchment focus:outline-none focus:border-terracotta"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-charcoal mb-1">Artisan Process Note</label>
                  <textarea
                    rows={3}
                    value={formData.artisanNotes}
                    onChange={(e) => setFormData({ ...formData, artisanNotes: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-xl bg-white border border-parchment focus:outline-none focus:border-terracotta"
                  />
                </div>
              </div>

              {/* Variants Manager */}
              <div className="p-4 sm:p-5 rounded-2xl bg-white border border-parchment space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center space-x-2">
                    <Layers className="w-4 h-4 text-terracotta" />
                    <h4 className="font-serif text-base font-medium text-charcoal">
                      Product Variants &amp; Editions ({formData.variants.length})
                    </h4>
                  </div>
                  <button
                    type="button"
                    onClick={handleAddVariant}
                    className="min-h-[38px] px-3.5 py-1.5 rounded-xl border border-parchment bg-ivory-50 hover:bg-brown hover:text-ivory-50 font-semibold transition-colors"
                  >
                    + Add Variant
                  </button>
                </div>

                {formData.variants.length > 0 && (
                  <div className="space-y-2.5">
                    {formData.variants.map((v, idx) => (
                      <div
                        key={v.id || idx}
                        className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-center p-3 rounded-xl bg-ivory-50 border border-parchment"
                      >
                        <div className="sm:col-span-4">
                          <label className="text-[10px] text-charcoal/55 block">Edition Name</label>
                          <input
                            type="text"
                            value={v.name}
                            onChange={(e) => handleUpdateVariant(idx, { name: e.target.value })}
                            className="w-full min-h-[38px] px-2.5 py-1.5 rounded-lg bg-white border border-parchment"
                          />
                        </div>
                        <div className="sm:col-span-2">
                          <label className="text-[10px] text-charcoal/55 block">Variant SKU</label>
                          <input
                            type="text"
                            value={v.sku}
                            onChange={(e) => handleUpdateVariant(idx, { sku: e.target.value })}
                            className="w-full min-h-[38px] px-2.5 py-1.5 rounded-lg bg-white border border-parchment font-mono text-[10px]"
                          />
                        </div>
                        <div className="sm:col-span-2">
                          <label className="text-[10px] text-charcoal/55 block">Swatch Hex</label>
                          <div className="flex items-center space-x-1.5">
                            <input
                              type="color"
                              value={v.colorHex || '#B96548'}
                              onChange={(e) => handleUpdateVariant(idx, { colorHex: e.target.value })}
                              className="w-8 h-8 rounded cursor-pointer border-0 flex-shrink-0"
                            />
                            <input
                              type="text"
                              value={v.colorName || ''}
                              onChange={(e) => handleUpdateVariant(idx, { colorName: e.target.value })}
                              placeholder="Color"
                              className="w-full min-w-0 min-h-[38px] px-2 py-1.5 rounded-lg bg-white border border-parchment text-[10px]"
                            />
                          </div>
                        </div>
                        <div className="sm:col-span-2">
                          <label className="text-[10px] text-charcoal/55 block">Price Override (₹)</label>
                          <input
                            type="number"
                            value={v.priceOverride || ''}
                            onChange={(e) =>
                              handleUpdateVariant(idx, {
                                priceOverride: e.target.value ? Number(e.target.value) : undefined,
                              })
                            }
                            placeholder="Default"
                            className="w-full min-h-[38px] px-2.5 py-1.5 rounded-lg bg-white border border-parchment"
                          />
                        </div>
                        <div className="sm:col-span-1">
                          <label className="text-[10px] text-charcoal/55 block">Stock</label>
                          <input
                            type="number"
                            value={v.stock}
                            onChange={(e) => handleUpdateVariant(idx, { stock: Number(e.target.value) })}
                            className="w-full min-h-[38px] px-2.5 py-1.5 rounded-lg bg-white border border-parchment"
                          />
                        </div>
                        <div className="sm:col-span-1 text-right sm:pt-3">
                          <button
                            type="button"
                            onClick={() => handleRemoveVariant(idx)}
                            className="min-w-[38px] min-h-[38px] inline-flex items-center justify-center text-red-600 hover:bg-red-50 rounded-lg border border-red-200 sm:border-transparent"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Checkboxes */}
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5 pt-2">
                <label className="flex items-center space-x-2 py-1 cursor-pointer font-medium">
                  <input
                    type="checkbox"
                    checked={formData.isPublished}
                    onChange={(e) => setFormData({ ...formData, isPublished: e.target.checked })}
                    className="w-4 h-4 rounded text-terracotta focus:ring-terracotta"
                  />
                  <span>Published on Storefront</span>
                </label>
                <label className="flex items-center space-x-2 py-1 cursor-pointer font-medium">
                  <input
                    type="checkbox"
                    checked={formData.isFeatured}
                    onChange={(e) => setFormData({ ...formData, isFeatured: e.target.checked })}
                    className="w-4 h-4 rounded text-terracotta focus:ring-terracotta"
                  />
                  <span>Featured Piece</span>
                </label>
                <label className="flex items-center space-x-2 py-1 cursor-pointer font-medium">
                  <input
                    type="checkbox"
                    checked={formData.isBestseller}
                    onChange={(e) => setFormData({ ...formData, isBestseller: e.target.checked })}
                    className="w-4 h-4 rounded text-terracotta focus:ring-terracotta"
                  />
                  <span>Homepage Bestseller</span>
                </label>
              </div>

              <div className="pt-4 border-t border-parchment flex flex-col-reverse sm:flex-row justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="min-h-[44px] px-5 py-2.5 rounded-xl border border-parchment bg-white hover:bg-parchment/60 font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="min-h-[44px] px-6 py-2.5 rounded-xl bg-terracotta text-white font-semibold hover:bg-terracotta-dark shadow-sm"
                >
                  {editingProduct ? 'Save Product Changes' : 'Create Product'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Visual Media Picker Modal */}
      <MediaPickerModal
        isOpen={pickerOpen}
        onClose={() => setPickerOpen(false)}
        mode={pickerMode}
        title={pickerMode === 'video' ? 'Select Hover Video Reel' : 'Select Product Photograph'}
        onSelect={(url) => {
          if (pickerTarget === 'video') {
            setFormData((prev) => ({ ...prev, videoUrl: url }));
          } else if (pickerTarget === 'add-image') {
            setFormData((prev) => ({ ...prev, images: [...prev.images, url] }));
          } else if (typeof pickerTarget === 'number') {
            setFormData((prev) => {
              const next = [...prev.images];
              next[pickerTarget] = url;
              return { ...prev, images: next };
            });
          }
        }}
      />
    </div>
  );
}
