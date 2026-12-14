import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import {
  ShoppingBag,
  Plus,
  Edit3,
  Trash2,
  Save,
  Eye,
  RefreshCw,
  Search,
  FileSpreadsheet,
  FileDown,
  Layers,
  Globe,
  DollarSign,
  ShieldCheck,
  Award,
  Pill,
  Wrench,
  X,
  Monitor,
  Smartphone,
  Filter,
} from 'lucide-react';
import { DashboardLayout } from '../components/ui/dashboard-layout';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { ProductEditModal } from '../components/shop/ProductEditModal';
import { ExcelBulkImportModal } from '../components/shop/ExcelBulkImportModal';
import { downloadShopProductsExcelTemplate } from '../services/excelShopImportService';
import { resolveMediaUrl } from '../lib/mediaUrl';
import { uploadService } from '../services/uploadService';
import {
  cmsService,
  initialCmsShopData,
  SHOP_DIVISIONS,
  SHOP_PRODUCT_TYPES,
  type CmsShopData,
  type ShopDynamicFilters,
  type ShopPagination,
  type ShopProductCard,
} from '../services/cmsService';

const createEmptyShopProduct = (): ShopProductCard => ({
  id: `prod-${Date.now()}`,
  slug: '',
  image: '',
  images: [],
  brand: { en: '', ar: '' },
  name: { en: '', ar: '' },
  description: { en: '', ar: '' },
  productDescription: { en: '', ar: '' },
  specifications: [],
  badges: [],
  categories: [],
  category: '',
  countryOfOrigin: '',
  certifications: [],
  productType: 'Medical device',
  productTypeAr: 'أجهزة طبية',
  pricingType: 'Quote Only',
  priceUsd: '',
  manufacturer: '',
  manufacturerAr: '',
  verificationRequired: true,
  mohRegistrationNo: '',
  genericName: '',
  genericNameAr: '',
  dosageForm: '',
  dosageFormAr: '',
  dosageFormStrength: '',
  dosageFormStrengthAr: '',
  warranty: '',
  division: 'Medics Innovator',
  buttonText: { en: 'Request a Quote', ar: 'طلب عرض أسعار' },
  buttonUrl: '/contact',
});

const ensureShopDefaults = (res?: Partial<CmsShopData>): CmsShopData => ({
  ...initialCmsShopData,
  ...res,
  headerSection: {
    ...initialCmsShopData.headerSection,
    ...(res?.headerSection || {}),
    products: (
      res?.headerSection?.products && res.headerSection.products.length > 0
        ? res.headerSection.products
        : initialCmsShopData.headerSection.products
    ).map((prod) => {
      const imgs =
        Array.isArray(prod.images) && prod.images.length > 0
          ? prod.images
          : prod.image
            ? [prod.image]
            : [];
      const cats =
        Array.isArray(prod.categories) && prod.categories.length > 0
          ? prod.categories
          : prod.category
            ? [prod.category]
            : [];
      const certs =
        Array.isArray(prod.certifications) && prod.certifications.length > 0
          ? prod.certifications
          : Array.isArray(prod.badges)
            ? prod.badges.map((b) => b.en).filter(Boolean)
            : [];
      const rawPt = (prod.productType || '').trim();
      const isLegacyPricing = /^(quote\s*only|fixed\s*price)$/i.test(rawPt);
      const pricingType = prod.pricingType || (isLegacyPricing ? rawPt : 'Quote Only');
      const productType =
        (!isLegacyPricing && rawPt) ||
        (prod.isPharmaceutical ? 'Medicine' : 'Medical device');
      return {
        ...prod,
        slug: prod.slug || '',
        image: imgs[0] || prod.image || '',
        images: imgs,
        categories: cats,
        categoriesAr: Array.isArray(prod.categoriesAr) ? prod.categoriesAr : [],
        category: cats[0] || prod.category || '',
        categoryAr: prod.categoryAr || prod.categoriesAr?.[0] || '',
        certifications: certs,
        productType,
        productTypeAr: prod.productTypeAr || '',
        pricingType,
        priceUsd: prod.priceUsd || '',
        manufacturer: prod.manufacturer || prod.brand?.en || '',
        manufacturerAr: prod.manufacturerAr || prod.brand?.ar || '',
        verificationRequired: Boolean(prod.verificationRequired),
        countryOfOrigin: prod.countryOfOrigin || '',
        mohRegistrationNo: prod.mohRegistrationNo || '',
        genericName: prod.genericName || '',
        genericNameAr: prod.genericNameAr || '',
        dosageForm: prod.dosageForm || prod.dosageFormStrength || '',
        dosageFormAr: prod.dosageFormAr || prod.dosageFormStrengthAr || '',
        dosageFormStrength: prod.dosageFormStrength || prod.dosageForm || '',
        dosageFormStrengthAr: prod.dosageFormStrengthAr || prod.dosageFormAr || '',
        warranty: prod.warranty || '',
        division: prod.division || '',
        specifications: Array.isArray(prod.specifications) ? prod.specifications : [],
        badges: Array.isArray(prod.badges) ? prod.badges : [],
      };
    }),
  },
});

export const ShopPage: React.FC = () => {
  const [shopData, setShopData] = useState<CmsShopData>(initialCmsShopData);
  const [loading, setLoading] = useState<boolean>(true);
  const [savingHeader, setSavingHeader] = useState<boolean>(false);
  const [activeLangTab, setActiveLangTab] = useState<'en' | 'ar'>('en');
  const [divisionFilter, setDivisionFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Add / Edit Product Modal
  const [isProductModalOpen, setIsProductModalOpen] = useState<boolean>(false);
  const [modalMode, setModalMode] = useState<'add' | 'edit'>('edit');
  const [activeProduct, setActiveProduct] = useState<ShopProductCard | null>(null);

  // Excel Bulk Import Modal
  const [isExcelImportOpen, setIsExcelImportOpen] = useState<boolean>(false);

  // Frontend Preview Modal (with live End-User Filters + Division Filter)
  const [isPreviewOpen, setIsPreviewOpen] = useState<boolean>(false);
  const [previewLang, setPreviewLang] = useState<'en' | 'ar'>('en');
  const [previewDevice, setPreviewDevice] = useState<'desktop' | 'mobile'>('desktop');
  const [previewDivisionFilter, setPreviewDivisionFilter] = useState<string>('all');
  const [previewSearch, setPreviewSearch] = useState<string>('');
  const [previewCategoryFilter, setPreviewCategoryFilter] = useState<string>('all');
  const [previewTypeFilter, setPreviewTypeFilter] = useState<string>('all');
  const [previewDosageFilter, setPreviewDosageFilter] = useState<string>('all');
  const [previewManufacturerFilter, setPreviewManufacturerFilter] = useState<string>('all');
  const [previewDynamicFilters, setPreviewDynamicFilters] = useState<ShopDynamicFilters | null>(null);
  const [previewFilteredProducts, setPreviewFilteredProducts] = useState<ShopProductCard[]>([]);
  const [previewPage, setPreviewPage] = useState<number>(1);
  const [previewPagination, setPreviewPagination] = useState<ShopPagination | null>(null);
  const [isFilteringPreview, setIsFilteringPreview] = useState<boolean>(false);

  useEffect(() => {
    document.title = 'Shop & Products | Innovator Group Admin';
    let isMounted = true;
    (async () => {
      try {
        const res = await cmsService.getCmsShop();
        if (isMounted) {
          const normalized = ensureShopDefaults(res);
          setShopData(normalized);
          setPreviewFilteredProducts(normalized.headerSection.products);
        }
      } catch (err: any) {
        console.error('Failed to load shop data:', err);
        if (isMounted) {
          toast.error('Failed to load shop catalog from server.');
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    })();
    return () => {
      isMounted = false;
    };
  }, []);

  const refreshShop = async () => {
    const res = await cmsService.getCmsShop();
    const normalized = ensureShopDefaults(res);
    setShopData(normalized);
  };

  // Sync Preview Modal dynamic filter options & live filter results
  useEffect(() => {
    if (!isPreviewOpen) return;
    let isMounted = true;
    (async () => {
      try {
        const dynamicOpts = await cmsService.getShopFilters(previewLang);
        if (isMounted) setPreviewDynamicFilters(dynamicOpts);
      } catch {
        // Fallback handled inside getShopFilters
      }
    })();
    return () => {
      isMounted = false;
    };
  }, [isPreviewOpen, previewLang, shopData.headerSection.products]);

  useEffect(() => {
    if (!isPreviewOpen) return;
    let isMounted = true;
    (async () => {
      setIsFilteringPreview(true);
      try {
        const { products, pagination } = await cmsService.filterCmsShopPaginated({
          division: previewDivisionFilter,
          category: previewCategoryFilter,
          productType: previewTypeFilter,
          dosageForm: previewDosageFilter,
          manufacturer: previewManufacturerFilter,
          search: previewSearch,
          lang: previewLang,
          page: previewPage,
          limit: 6,
        });
        if (isMounted) {
          setPreviewFilteredProducts(products);
          setPreviewPagination(pagination);
        }
      } finally {
        if (isMounted) setIsFilteringPreview(false);
      }
    })();
    return () => {
      isMounted = false;
    };
  }, [
    isPreviewOpen,
    previewLang,
    previewPage,
    previewDivisionFilter,
    previewCategoryFilter,
    previewTypeFilter,
    previewDosageFilter,
    previewManufacturerFilter,
    previewSearch,
    shopData.headerSection.products,
  ]);

  const handleSaveHeader = async () => {
    try {
      setSavingHeader(true);
      const updated = await cmsService.updateCmsShop(shopData);
      setShopData(ensureShopDefaults(updated));
      toast.success('Shop section settings saved!');
    } catch (err: any) {
      toast.error(err.message || 'Failed to save shop section');
    } finally {
      setSavingHeader(false);
    }
  };

  const handleOpenAddProduct = () => {
    setModalMode('add');
    setActiveProduct(createEmptyShopProduct());
    setIsProductModalOpen(true);
  };

  const handleOpenEditProduct = (product: ShopProductCard) => {
    setModalMode('edit');
    setActiveProduct(product);
    setIsProductModalOpen(true);
  };

  const handleSaveProductFromModal = async (savedProduct: ShopProductCard) => {
    const existing = shopData.headerSection.products || [];
    const nextList =
      modalMode === 'add'
        ? [...existing, savedProduct]
        : existing.map((p) =>
          (p.id && savedProduct.id && p.id === savedProduct.id) ||
            (p.slug && savedProduct.slug && p.slug === savedProduct.slug)
            ? savedProduct
            : p
        );

    const nextShopData: CmsShopData = {
      ...shopData,
      headerSection: {
        ...shopData.headerSection,
        products: nextList,
      },
    };
    const updated = await cmsService.updateCmsShop(nextShopData);
    setShopData(ensureShopDefaults(updated));
  };

  const handleDeleteProduct = async (product: ShopProductCard) => {
    const name = product.name?.en || product.slug || 'this product';
    if (!window.confirm(`Delete "${name}" from Shop catalog?`)) return;
    try {
      const targetId = product.id || product.slug || '';
      const updated = await cmsService.deleteShopProduct(targetId);
      const urlsToCleanup = Array.from(
        new Set([product.image, ...(product.images || [])].filter(Boolean))
      );
      urlsToCleanup.forEach((u) => {
        uploadService.deleteFile(u).catch(() => {});
      });
      setShopData(ensureShopDefaults(updated));
      toast.success(`Deleted "${name}"`);
    } catch (err: any) {
      toast.error(err.message || 'Failed to delete product');
    }
  };

  const allProducts = shopData.headerSection.products || [];

  const availableDivisions = Array.from(
    new Set([
      ...SHOP_DIVISIONS,
      ...allProducts.map((p) => (p.division || '').trim()).filter(Boolean),
    ])
  );

  const availableProductTypes = Array.from(
    new Set([
      ...SHOP_PRODUCT_TYPES,
      ...allProducts
        .map((p) => (p.productType || '').trim())
        .filter((v) => v && !/^(quote\s*only|fixed\s*price)$/i.test(v)),
    ])
  );

  const countByDivision = (div: string) =>
    allProducts.filter(
      (p) => (p.division || '').trim().toLowerCase() === div.trim().toLowerCase()
    ).length;

  const filteredProducts = allProducts.filter((p) => {
    if (divisionFilter !== 'all') {
      const pd = (p.division || '').trim().toLowerCase();
      const target = divisionFilter.trim().toLowerCase();
      if (!pd || (!pd.includes(target) && !target.includes(pd))) return false;
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const hay = [
        p.name?.en,
        p.name?.ar,
        p.brand?.en,
        p.brand?.ar,
        p.slug,
        p.division,
        p.countryOfOrigin,
        p.genericName,
        p.mohRegistrationNo,
        ...(p.categories || []),
        ...(p.certifications || []),
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  if (loading) {
    return (
      <DashboardLayout>
        <div className="flex flex-col items-center justify-center min-h-[60vh] gap-3">
          <RefreshCw className="w-8 h-8 animate-spin text-[#F68E2D]" />
          <p className="text-xs text-white/50">Loading Shop catalog...</p>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="space-y-6 pb-12">
        {/* Top Bar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-white/10">
          <div className="flex items-start gap-3">
            <div className="w-11 h-11 rounded-xl bg-[#F68E2D]/15 border border-[#F68E2D]/30 flex items-center justify-center text-[#F68E2D] shrink-0">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight flex items-center gap-2">
                Shop &amp; Products Catalog
                <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-[#F68E2D]/20 text-[#F68E2D] border border-[#F68E2D]/30">
                  {allProducts.length}
                </span>
              </h1>
              <p className="text-xs text-white/60 mt-0.5">
                Manage products, divisions, categories, certifications, pricing, and pharmaceutical compliance fields.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Language Switcher */}
            <div className="bg-white/5 border border-white/10 rounded-lg p-1 flex items-center gap-1">
              <button
                type="button"
                onClick={() => setActiveLangTab('en')}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-all cursor-pointer ${activeLangTab === 'en'
                    ? 'bg-[#F68E2D] text-white shadow'
                    : 'text-white/70 hover:text-white'
                  }`}
              >
                🇬🇧 EN
              </button>
              <button
                type="button"
                onClick={() => setActiveLangTab('ar')}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-all cursor-pointer ${activeLangTab === 'ar'
                    ? 'bg-[#F68E2D] text-white shadow'
                    : 'text-white/70 hover:text-white'
                  }`}
              >
                🇸🇦 AR
              </button>
            </div>

            <button
              type="button"
              onClick={() => downloadShopProductsExcelTemplate({ withSampleData: true })}
              className="px-3 py-2 rounded-lg text-xs font-semibold bg-white/5 hover:bg-white/10 text-white/90 border border-white/10 flex items-center gap-1.5 cursor-pointer"
            >
              <FileDown className="w-3.5 h-3.5 text-emerald-400" />
              Excel Template
            </button>

            <button
              type="button"
              onClick={() => setIsExcelImportOpen(true)}
              className="px-3 py-2 rounded-lg text-xs font-semibold bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-300 border border-emerald-500/30 flex items-center gap-1.5 cursor-pointer"
            >
              <FileSpreadsheet className="w-3.5 h-3.5" />
              Import Excel
            </button>

            <Button
              type="button"
              variant="outline"
              onClick={() => {
                setPreviewDivisionFilter('all');
                setIsPreviewOpen(true);
              }}
              className="border-white/15 bg-white/5 hover:bg-white/10 text-white text-xs px-3.5 py-2 rounded-lg flex items-center gap-1.5 cursor-pointer"
            >
              <Eye className="w-3.5 h-3.5 text-[#F68E2D]" />
              Preview Shop
            </Button>

            <Button
              type="button"
              onClick={handleOpenAddProduct}
              className="bg-[#F68E2D] hover:bg-[#e28124] text-white font-semibold text-xs px-4 py-2 rounded-lg flex items-center gap-1.5 shadow-lg shadow-[#F68E2D]/20 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              Add Product
            </Button>
          </div>
        </div>

        {/* Shop Section Header Card */}
        <Card className="bg-[#0b1028] border border-white/10 shadow-xl overflow-hidden">
          <CardHeader className="bg-white/5 border-b border-white/10 px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <CardTitle className="text-sm font-bold text-white uppercase tracking-wider">
                Shop Section Header ({activeLangTab === 'en' ? 'English' : 'Arabic'})
              </CardTitle>
              <p className="text-xs text-white/50 mt-0.5">
                Configure the Shop page title and introductory description.
              </p>
            </div>
            <Button
              type="button"
              onClick={handleSaveHeader}
              disabled={savingHeader}
              className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs px-4 py-2 rounded-lg flex items-center gap-1.5 cursor-pointer self-start sm:self-auto"
            >
              {savingHeader ? (
                <>
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" /> Saving...
                </>
              ) : (
                <>
                  <Save className="w-3.5 h-3.5" /> Save Section Header
                </>
              )}
            </Button>
          </CardHeader>

          <CardContent className="p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] font-semibold text-white/70 uppercase tracking-wider mb-1.5">
                Header Title
              </label>
              <input
                type="text"
                dir={activeLangTab === 'ar' ? 'rtl' : 'ltr'}
                value={shopData.headerSection.title?.[activeLangTab] || ''}
                onChange={(e) =>
                  setShopData((prev) => ({
                    ...prev,
                    headerSection: {
                      ...prev.headerSection,
                      title: { ...prev.headerSection.title, [activeLangTab]: e.target.value },
                    },
                  }))
                }
                className={`w-full px-3 py-2 text-xs rounded-lg bg-white/5 border border-white/10 text-white focus:outline-none focus:border-[#F68E2D] ${activeLangTab === 'ar' ? 'text-right' : ''
                  }`}
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-white/70 uppercase tracking-wider mb-1.5">
                Introductory Description
              </label>
              <input
                type="text"
                dir={activeLangTab === 'ar' ? 'rtl' : 'ltr'}
                value={shopData.headerSection.description?.[activeLangTab] || ''}
                onChange={(e) =>
                  setShopData((prev) => ({
                    ...prev,
                    headerSection: {
                      ...prev.headerSection,
                      description: {
                        ...prev.headerSection.description,
                        [activeLangTab]: e.target.value,
                      },
                    },
                  }))
                }
                className={`w-full px-3 py-2 text-xs rounded-lg bg-white/5 border border-white/10 text-white focus:outline-none focus:border-[#F68E2D] ${activeLangTab === 'ar' ? 'text-right' : ''
                  }`}
              />
            </div>
          </CardContent>
        </Card>

        {/* Division Filter & Search Bar */}
        <div className="p-4 rounded-2xl bg-[#0b1028] border border-white/10 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold text-white/60 flex items-center gap-1.5 mr-1">
              <Filter className="w-3.5 h-3.5 text-[#F68E2D]" />
              Division:
            </span>
            <button
              type="button"
              onClick={() => setDivisionFilter('all')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${divisionFilter === 'all'
                  ? 'bg-[#F68E2D] text-white shadow'
                  : 'bg-white/5 text-white/70 hover:text-white'
                }`}
            >
              All ({allProducts.length})
            </button>
            {availableDivisions.map((div) => (
              <button
                key={div}
                type="button"
                onClick={() => setDivisionFilter(div)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${divisionFilter.toLowerCase() === div.toLowerCase()
                    ? 'bg-[#F68E2D] text-white shadow'
                    : 'bg-white/5 text-white/70 hover:text-white'
                  }`}
              >
                {div} ({countByDivision(div)})
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="w-4 h-4 text-white/40 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search name, SKU, category, origin..."
              className="w-full pl-9 pr-3 py-2 rounded-lg bg-black/30 border border-white/10 text-xs text-white placeholder-white/40 focus:outline-none focus:border-[#F68E2D]"
            />
          </div>
        </div>

        {/* Products Grid */}
        {filteredProducts.length === 0 ? (
          <div className="p-12 rounded-2xl bg-[#0b1028] border border-white/10 text-center space-y-3">
            <ShoppingBag className="w-10 h-10 text-white/25 mx-auto" />
            <p className="text-sm text-white/70 font-medium">
              No products match the selected division or search query.
            </p>
            <div className="flex items-center justify-center gap-2">
              {divisionFilter !== 'all' && (
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setDivisionFilter('all')}
                  className="border-white/15 text-white text-xs px-3 py-2 rounded-lg cursor-pointer"
                >
                  Show All Divisions
                </Button>
              )}
              <Button
                type="button"
                onClick={handleOpenAddProduct}
                className="bg-[#F68E2D] hover:bg-[#e28124] text-white text-xs px-4 py-2 rounded-lg inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-4 h-4" /> Add Product
              </Button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
            {filteredProducts.map((product, idx) => (
              <Card
                key={product.id || idx}
                className="bg-[#0b1028] border border-white/10 hover:border-[#F68E2D]/40 transition-all shadow-xl overflow-hidden flex flex-col justify-between"
              >
                <div className="p-5 space-y-4">
                  {/* Image */}
                  <div className="relative h-44 rounded-xl bg-black/40 border border-white/10 overflow-hidden">
                    {product.image || product.images?.[0] ? (
                      <img
                        src={resolveMediaUrl(product.images?.[0] || product.image)}
                        alt={product.name?.[activeLangTab] || product.name?.en || 'Product'}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-white/30 text-xs">
                        No Image
                      </div>
                    )}

                    <div className="absolute top-2.5 left-2.5 flex flex-wrap gap-1.5">
                      {product.division && (
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#F68E2D] text-white shadow">
                          {product.division}
                        </span>
                      )}
                      {product.productType && (
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-sky-600/90 text-white shadow">
                          {activeLangTab === 'ar'
                            ? product.productTypeAr || product.productType
                            : product.productType}
                        </span>
                      )}
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-black/75 text-white border border-white/15">
                        {product.pricingType || 'Quote Only'}
                        {product.pricingType === 'Fixed Price' && product.priceUsd
                          ? ` • $${product.priceUsd}`
                          : ''}
                      </span>
                    </div>
                  </div>

                  {/* Header */}
                  <div className="space-y-1" dir={activeLangTab === 'ar' ? 'rtl' : 'ltr'}>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-semibold text-white/50">
                        {product.brand?.[activeLangTab] || product.brand?.en || '—'}
                      </span>
                      {product.slug && (
                        <span className="text-[10px] font-mono text-white/40">{product.slug}</span>
                      )}
                    </div>
                    <h3 className="text-base font-bold text-white line-clamp-1">
                      {product.name?.[activeLangTab] || product.name?.en || 'Untitled Product'}
                    </h3>
                    <p className="text-xs text-white/60 line-clamp-2">
                      {product.description?.[activeLangTab] || product.description?.en || '—'}
                    </p>
                  </div>

                  {/* Categories & Certifications */}
                  <div className="flex flex-wrap gap-1.5">
                    {(product.categories || []).map((cat, cIdx) => (
                      <span
                        key={cat}
                        className="px-2 py-0.5 rounded-md text-[10px] font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-500/25"
                      >
                        {activeLangTab === 'ar'
                          ? product.categoriesAr?.[cIdx] || cat
                          : cat}
                      </span>
                    ))}
                    {(product.certifications || []).map((cert) => (
                      <span
                        key={cert}
                        className="px-2 py-0.5 rounded-md text-[10px] font-semibold bg-amber-500/15 text-amber-300 border border-amber-500/25 inline-flex items-center gap-1"
                      >
                        <Award className="w-2.5 h-2.5" /> {cert}
                      </span>
                    ))}
                  </div>

                  {/* Metadata rows */}
                  <div className="pt-2 border-t border-white/10 space-y-1.5 text-[11px] text-white/70">
                    {product.countryOfOrigin && (
                      <div className="flex items-center gap-1.5">
                        <Globe className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                        <span>Origin: {product.countryOfOrigin}</span>
                      </div>
                    )}
                    {product.priceUsd && (
                      <div className="flex items-center gap-1.5">
                        <DollarSign className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                        <span>Price: ${product.priceUsd} USD</span>
                      </div>
                    )}
                    <div className="flex items-center gap-1.5">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#F68E2D] shrink-0" />
                      <span>
                        Verification Required: {product.verificationRequired ? 'Yes' : 'No'}
                      </span>
                    </div>
                    {product.warranty && (
                      <div className="flex items-center gap-1.5">
                        <Wrench className="w-3.5 h-3.5 text-white/50 shrink-0" />
                        <span className="truncate">{product.warranty}</span>
                      </div>
                    )}
                    {(product.isPharmaceutical ||
                      product.mohRegistrationNo ||
                      product.genericName ||
                      product.dosageFormStrength) && (
                        <div className="p-2 rounded-lg bg-purple-500/10 border border-purple-500/20 text-[10px] text-purple-200 space-y-0.5 mt-1">
                          <div className="font-bold flex items-center justify-between gap-1 text-purple-300">
                            <span className="inline-flex items-center gap-1">
                              <Pill className="w-3 h-3" /> Pharma Details
                            </span>
                            <span className="px-1.5 py-0.2 rounded bg-purple-500/20 border border-purple-400/30 text-[9px]">
                              isPharmaceutical: {product.isPharmaceutical ? 'true' : 'false'}
                            </span>
                          </div>
                          {product.mohRegistrationNo && (
                            <div>MOH Reg: {product.mohRegistrationNo}</div>
                          )}
                          {product.genericName && <div>Generic: {product.genericName}</div>}
                          {product.dosageFormStrength && (
                            <div>Dosage: {product.dosageFormStrength}</div>
                          )}
                        </div>
                      )}
                  </div>
                </div>

                {/* Card Footer */}
                <div className="px-5 py-3 bg-white/[0.03] border-t border-white/10 flex items-center justify-between gap-2">
                  <span className="text-[11px] text-white/45 flex items-center gap-1">
                    <Layers className="w-3 h-3" /> {product.specifications?.length || 0} specs
                  </span>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => handleOpenEditProduct(product)}
                      className="px-3 py-1.5 rounded-lg bg-sky-500/15 hover:bg-sky-500/25 text-sky-300 border border-sky-500/30 text-xs font-semibold flex items-center gap-1 cursor-pointer"
                    >
                      <Edit3 className="w-3.5 h-3.5" /> Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteProduct(product)}
                      className="p-1.5 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 cursor-pointer"
                      title="Delete product"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>

      {/* Add / Edit Product Modal */}
      <ProductEditModal
        isOpen={isProductModalOpen}
        onClose={() => setIsProductModalOpen(false)}
        product={activeProduct}
        mode={modalMode}
        availableDivisions={availableDivisions}
        availableProductTypes={availableProductTypes}
        onSave={handleSaveProductFromModal}
      />

      {/* Excel Bulk Import Modal */}
      <ExcelBulkImportModal
        isOpen={isExcelImportOpen}
        onClose={() => setIsExcelImportOpen(false)}
        onImportSuccess={refreshShop}
        currentProducts={allProducts}
      />

      {/* Frontend Preview Modal (with live Division Filtering) */}
      {isPreviewOpen && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex flex-col">
          <div className="bg-[#0b1028] border-b border-white/10 px-6 py-3.5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <Eye className="w-4 h-4 text-[#F68E2D]" />
              <span className="text-sm font-bold text-white">
                Shop Frontend Preview (Division Filter)
              </span>
            </div>

            <div className="flex items-center gap-2">
              <div className="bg-white/5 border border-white/10 rounded-lg p-0.5 flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setPreviewLang('en')}
                  className={`px-2.5 py-1 rounded text-xs font-semibold cursor-pointer ${previewLang === 'en' ? 'bg-[#F68E2D] text-white' : 'text-white/60'
                    }`}
                >
                  EN
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewLang('ar')}
                  className={`px-2.5 py-1 rounded text-xs font-semibold cursor-pointer ${previewLang === 'ar' ? 'bg-[#F68E2D] text-white' : 'text-white/60'
                    }`}
                >
                  AR
                </button>
              </div>

              <div className="bg-white/5 border border-white/10 rounded-lg p-0.5 flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setPreviewDevice('desktop')}
                  className={`p-1.5 rounded cursor-pointer ${previewDevice === 'desktop' ? 'bg-[#F68E2D] text-white' : 'text-white/60'
                    }`}
                >
                  <Monitor className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewDevice('mobile')}
                  className={`p-1.5 rounded cursor-pointer ${previewDevice === 'mobile' ? 'bg-[#F68E2D] text-white' : 'text-white/60'
                    }`}
                >
                  <Smartphone className="w-3.5 h-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => setIsPreviewOpen(false)}
                className="p-1.5 rounded-lg text-white/60 hover:text-white hover:bg-white/10 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-6 flex justify-center">
            <div
              className={`w-full transition-all ${previewDevice === 'mobile' ? 'max-w-md' : 'max-w-6xl'
                } space-y-6`}
              dir={previewLang === 'ar' ? 'rtl' : 'ltr'}
            >
              <div className="space-y-2">
                <h2 className="text-3xl font-black text-white">
                  {shopData.headerSection.title?.[previewLang] || 'Our Products'}
                </h2>
                <p className="text-sm text-white/65 max-w-2xl">
                  {shopData.headerSection.description?.[previewLang]}
                </p>
              </div>

              {/* Dynamic End-User Filters Preview (EN & AR) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 p-4 rounded-2xl bg-white/[0.03] border border-white/10">
                <input
                  type="text"
                  value={previewSearch}
                  onChange={(e) => {
                    setPreviewSearch(e.target.value);
                    setPreviewPage(1);
                  }}
                  placeholder={
                    previewLang === 'ar'
                      ? 'ابحث باسم المنتج أو الاسم العلمي...'
                      : 'Search product / generic...'
                  }
                  className="px-3 py-2 rounded-lg bg-black/40 border border-white/10 text-xs text-white placeholder-white/40 focus:outline-none focus:border-[#F68E2D]"
                />
                <select
                  value={previewCategoryFilter}
                  onChange={(e) => {
                    setPreviewCategoryFilter(e.target.value);
                    setPreviewPage(1);
                  }}
                  className="px-3 py-2 rounded-lg bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:border-[#F68E2D]"
                >
                  <option value="all" className="bg-[#0d1226]">
                    {previewLang === 'ar' ? 'جميع الفئات' : 'All Categories'}
                  </option>
                  {(previewDynamicFilters?.categories || []).map((c) => (
                    <option key={c.value} value={c.value} className="bg-[#0d1226]">
                      {previewLang === 'ar' ? c.ar || c.labelAr || c.label : c.en || c.label} ({c.count})
                    </option>
                  ))}
                </select>
                <select
                  value={previewTypeFilter}
                  onChange={(e) => {
                    setPreviewTypeFilter(e.target.value);
                    setPreviewPage(1);
                  }}
                  className="px-3 py-2 rounded-lg bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:border-[#F68E2D]"
                >
                  <option value="all" className="bg-[#0d1226]">
                    {previewLang === 'ar' ? 'جميع أنواع المنتجات' : 'All Product Types'}
                  </option>
                  {(previewDynamicFilters?.productTypes || []).map((t) => (
                    <option key={t.value} value={t.value} className="bg-[#0d1226]">
                      {previewLang === 'ar' ? t.ar || t.labelAr || t.label : t.en || t.label} ({t.count})
                    </option>
                  ))}
                </select>
                <select
                  value={previewDosageFilter}
                  onChange={(e) => {
                    setPreviewDosageFilter(e.target.value);
                    setPreviewPage(1);
                  }}
                  className="px-3 py-2 rounded-lg bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:border-[#F68E2D]"
                >
                  <option value="all" className="bg-[#0d1226]">
                    {previewLang === 'ar' ? 'جميع الأشكال الصيدلانية' : 'All Dosage Forms'}
                  </option>
                  {(previewDynamicFilters?.dosageForms || []).map((d) => (
                    <option key={d.value} value={d.value} className="bg-[#0d1226]">
                      {previewLang === 'ar' ? d.ar || d.labelAr || d.label : d.en || d.label} ({d.count})
                    </option>
                  ))}
                </select>
                <select
                  value={previewManufacturerFilter}
                  onChange={(e) => {
                    setPreviewManufacturerFilter(e.target.value);
                    setPreviewPage(1);
                  }}
                  className="px-3 py-2 rounded-lg bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:border-[#F68E2D]"
                >
                  <option value="all" className="bg-[#0d1226]">
                    {previewLang === 'ar' ? 'جميع الشركات المصنعة' : 'All Manufacturers'}
                  </option>
                  {(previewDynamicFilters?.manufacturers || []).map((m) => (
                    <option key={m.value} value={m.value} className="bg-[#0d1226]">
                      {previewLang === 'ar' ? m.ar || m.labelAr || m.label : m.en || m.label} ({m.count})
                    </option>
                  ))}
                </select>
              </div>

              {/* Division Filter Pills */}
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    setPreviewDivisionFilter('all');
                    setPreviewPage(1);
                  }}
                  className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${previewDivisionFilter === 'all'
                      ? 'bg-[#F68E2D] text-white shadow'
                      : 'bg-white/5 text-white/70 border border-white/10 hover:text-white'
                    }`}
                >
                  {previewLang === 'ar' ? 'كل الأقسام' : 'All Divisions'}
                </button>
                {availableDivisions.map((div) => (
                  <button
                    key={div}
                    type="button"
                    onClick={() => {
                      setPreviewDivisionFilter(div);
                      setPreviewPage(1);
                    }}
                    className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${previewDivisionFilter.toLowerCase() === div.toLowerCase()
                        ? 'bg-[#F68E2D] text-white shadow'
                        : 'bg-white/5 text-white/70 border border-white/10 hover:text-white'
                      }`}
                  >
                    {div}
                  </button>
                ))}
              </div>

              {isFilteringPreview ? (
                <div className="py-12 flex justify-center">
                  <RefreshCw className="w-6 h-6 animate-spin text-[#F68E2D]" />
                </div>
              ) : (
                <>
                  {previewFilteredProducts.length === 0 ? (
                    <div className="py-12 text-center rounded-2xl bg-[#121624] border border-white/10 text-xs text-white/60">
                      {previewLang === 'ar' ? 'لا توجد منتجات مطابقة' : 'No matching products found'}
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                      {previewFilteredProducts.map((product, idx) => (
                        <div
                          key={product.id || idx}
                          className="rounded-2xl bg-[#121624] border border-white/10 p-5 space-y-4 flex flex-col justify-between"
                        >
                          <div className="space-y-3">
                            <div className="h-44 rounded-xl overflow-hidden bg-black/40">
                              {product.image || product.images?.[0] ? (
                                <img
                                  src={resolveMediaUrl(product.images?.[0] || product.image)}
                                  alt={product.name?.[previewLang] || product.name?.en}
                                  className="w-full h-full object-cover"
                                />
                              ) : (
                                <div className="w-full h-full flex items-center justify-center text-white/30 text-xs">
                                  No Image
                                </div>
                              )}
                            </div>
                            <div className="flex flex-wrap gap-1.5">
                              {product.division && (
                                <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#F68E2D]/20 text-[#F68E2D]">
                                  {product.division}
                                </span>
                              )}
                              {product.productType && (
                                <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-sky-500/20 text-sky-300">
                                  {previewLang === 'ar'
                                    ? product.productTypeAr || product.productType
                                    : product.productType}
                                </span>
                              )}
                            </div>
                            <h3 className="text-base font-bold text-white">
                              {product.name?.[previewLang] || product.name?.en}
                            </h3>
                            <p className="text-xs text-white/60 line-clamp-2">
                              {product.description?.[previewLang] || product.description?.en}
                            </p>
                          </div>

                          <div className="pt-2 border-t border-white/10 flex items-center justify-between text-xs">
                            <span className="font-semibold text-emerald-400">
                              {product.pricingType === 'Fixed Price' && product.priceUsd
                                ? `$${product.priceUsd} USD`
                                : product.pricingType || 'Quote Only'}
                            </span>
                            <span className="text-[#F68E2D] font-bold">
                              {product.buttonText?.[previewLang] || 'Request a Quote'} &rarr;
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {previewPagination && previewPagination.totalPages > 0 && (
                    <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs">
                      <span className="text-white/60">
                        {previewLang === 'ar'
                          ? `صفحة ${previewPagination.page} من ${previewPagination.totalPages} • عرض ${previewPagination.count} من أصل ${previewPagination.totalItems} منتج`
                          : `Page ${previewPagination.page} of ${previewPagination.totalPages} • Showing ${previewPagination.count} of ${previewPagination.totalItems} products`}
                      </span>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          disabled={!previewPagination.hasPrevPage}
                          onClick={() => setPreviewPage((p) => Math.max(1, p - 1))}
                          className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-white disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed hover:bg-white/10"
                        >
                          {previewLang === 'ar' ? 'السابق' : 'Previous'}
                        </button>
                        {Array.from({ length: previewPagination.totalPages }, (_, i) => i + 1).map((pg) => (
                          <button
                            key={pg}
                            type="button"
                            onClick={() => setPreviewPage(pg)}
                            className={`px-3 py-1.5 rounded-lg font-semibold cursor-pointer ${
                              pg === previewPagination.page
                                ? 'bg-[#F68E2D] text-white'
                                : 'bg-white/5 border border-white/10 text-white/70 hover:text-white'
                            }`}
                          >
                            {pg}
                          </button>
                        ))}
                        <button
                          type="button"
                          disabled={!previewPagination.hasNextPage}
                          onClick={() => setPreviewPage((p) => p + 1)}
                          className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-white disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed hover:bg-white/10"
                        >
                          {previewLang === 'ar' ? 'التالي' : 'Next'}
                        </button>
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
};
