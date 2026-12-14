import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import {
  Building2,
  Save,
  Eye,
  RefreshCw,
  ArrowLeft,
  Globe,
  FileText,
  Image as ImageIcon,
  X,
} from 'lucide-react';
import { DashboardLayout } from '../components/ui/dashboard-layout';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { ImageUploadField } from '../components/ui/ImageUploadField';
import { resolveMediaUrl } from '../lib/mediaUrl';
import {
  cmsService,
  type CmsParentCompanyData,
  initialCmsParentCompanyData,
} from '../services/cmsService';

export const ParentCompanyPage: React.FC = () => {
  const [data, setData] = useState<CmsParentCompanyData>(initialCmsParentCompanyData);
  const [loading, setLoading] = useState<boolean>(true);
  const [saving, setSaving] = useState<boolean>(false);
  const [activeLangTab, setActiveLangTab] = useState<'en' | 'ar'>('en');
  const [showPreviewModal, setShowPreviewModal] = useState<boolean>(false);
  const [previewLang, setPreviewLang] = useState<'en' | 'ar'>('en');

  const ensureDefaults = (res?: Partial<CmsParentCompanyData>): CmsParentCompanyData => ({
    ...initialCmsParentCompanyData,
    websiteName: {
      ...initialCmsParentCompanyData.websiteName,
      ...(res?.websiteName || {}),
    },
    logo: typeof res?.logo === 'string' ? res.logo : initialCmsParentCompanyData.logo,
    image: typeof res?.image === 'string' ? res.image : initialCmsParentCompanyData.image,
    shortDescription: {
      ...initialCmsParentCompanyData.shortDescription,
      ...(res?.shortDescription || {}),
    },
    isActive: res?.isActive !== false,
  });

  const loadData = useCallback(async () => {
    try {
      setLoading(true);
      const res = await cmsService.getParentCompany();
      setData(ensureDefaults(res));
    } catch (err) {
      console.error('Failed to load Parent Company:', err);
      toast.error('Failed to load Parent Company data from server. Using fallback.');
      setData(initialCmsParentCompanyData);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleSave = async () => {
    try {
      setSaving(true);
      const res = await cmsService.updateParentCompany(data);
      if (res.success && res.data) {
        setData(ensureDefaults(res.data));
        toast.success(res.message || 'Parent Company details saved and published!');
      }
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to save Parent Company details.';
      toast.error(message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6 pb-20">
        {/* Top Header */}
        <div className="bg-[#14112E] border border-white/10 rounded-2xl p-6 shadow-xl flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#F68E2D]/15 border border-[#F68E2D]/30 flex items-center justify-center text-[#F68E2D] shrink-0">
              <Building2 className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <Link
                  to="/cms"
                  className="text-xs font-semibold text-white/50 hover:text-[#F68E2D] flex items-center gap-1 transition-colors"
                >
                  <ArrowLeft className="w-3.5 h-3.5" /> CMS Portal
                </Link>
                <span className="text-white/20">/</span>
                <span className="text-xs font-semibold text-[#F68E2D]">Parent Company</span>
              </div>
              <h1 className="text-2xl font-bold text-white tracking-tight mt-1">
                Parent Company Settings
              </h1>
              <p className="text-xs text-white/60 mt-1 max-w-2xl leading-relaxed">
                Manage the parent holding company website name, logo, and short description synced to the public API.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Language Switcher */}
            <div className="flex items-center bg-white/5 border border-white/10 rounded-xl p-1">
              <button
                type="button"
                onClick={() => setActiveLangTab('en')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${activeLangTab === 'en'
                    ? 'bg-[#F68E2D] text-white shadow'
                    : 'text-white/60 hover:text-white'
                  }`}
              >
                🇬🇧 EN
              </button>
              <button
                type="button"
                onClick={() => setActiveLangTab('ar')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${activeLangTab === 'ar'
                    ? 'bg-[#F68E2D] text-white shadow'
                    : 'text-white/60 hover:text-white'
                  }`}
              >
                🇮🇶 AR
              </button>
            </div>

            <Button
              type="button"
              variant="outline"
              onClick={loadData}
              disabled={loading}
              className="border-white/10 bg-white/5 hover:bg-white/10 text-white text-xs gap-1.5 h-10"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
              Reload
            </Button>

            <Button
              type="button"
              variant="outline"
              onClick={() => {
                setPreviewLang(activeLangTab);
                setShowPreviewModal(true);
              }}
              className="border-sky-500/30 bg-sky-500/10 hover:bg-sky-500/20 text-sky-400 text-xs gap-1.5 h-10"
            >
              <Eye className="w-3.5 h-3.5" />
              Live Preview
            </Button>

            <Button
              type="button"
              onClick={handleSave}
              disabled={saving || loading}
              className="bg-[#F68E2D] hover:bg-[#e57e1f] text-white font-semibold text-xs gap-1.5 h-10 px-5 shadow-lg shadow-[#F68E2D]/20"
            >
              <Save className="w-4 h-4" />
              {saving ? 'Saving...' : 'Save Changes'}
            </Button>
          </div>
        </div>

        {/* Main Editor Card */}
        {loading ? (
          <div className="bg-[#14112E] border border-white/10 rounded-2xl p-12 text-center">
            <RefreshCw className="w-8 h-8 text-[#F68E2D] animate-spin mx-auto mb-3" />
            <p className="text-sm text-white/60">Loading Parent Company configuration...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Form Column */}
            <div className="lg:col-span-2 space-y-6">
              <Card className="bg-[#14112E] border-white/10 text-white shadow-xl">
                <CardHeader className="border-b border-white/5 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-2.5">
                    <Globe className="w-5 h-5 text-[#F68E2D]" />
                    <div>
                      <CardTitle className="text-base font-bold text-white">
                        Parent Company Profile ({activeLangTab === 'ar' ? 'العربية' : 'English'})
                      </CardTitle>
                      <p className="text-xs text-white/50 mt-0.5">
                        Configure website name, logo image, and short overview description.
                      </p>
                    </div>
                  </div>

                  <label className="flex items-center gap-2 text-xs text-white/70 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={data.isActive !== false}
                      onChange={(e) => setData((prev) => ({ ...prev, isActive: e.target.checked }))}
                      className="rounded border-white/20 bg-white/5 text-[#F68E2D] focus:ring-[#F68E2D]"
                    />
                    Active
                  </label>
                </CardHeader>

                <CardContent className="p-6 space-y-6">
                  {/* Website Name */}
                  <div>
                    <label className="text-xs font-semibold text-white/80 block mb-2">
                      {activeLangTab === 'ar' ? '🇮🇶 Website Name (العربية)' : '🇬🇧 Website Name (English)'}
                    </label>
                    <input
                      type="text"
                      dir={activeLangTab === 'ar' ? 'rtl' : 'ltr'}
                      value={data.websiteName[activeLangTab] || ''}
                      onChange={(e) =>
                        setData((prev) => ({
                          ...prev,
                          websiteName: {
                            ...prev.websiteName,
                            [activeLangTab]: e.target.value,
                          },
                        }))
                      }
                      placeholder={
                        activeLangTab === 'ar'
                          ? 'مجموعة المبتكر أو اسم الموقع'
                          : 'e.g. Al Mobtaker Group'
                      }
                      className="w-full rounded-xl bg-[#0D0B1F] border border-white/10 px-4 py-3 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-[#F68E2D] transition-colors"
                    />
                  </div>

                  {/* Logo Upload */}
                  <div>
                    <ImageUploadField
                      label="Parent Company Logo"
                      value={data.logo}
                      onChange={(url) => setData((prev) => ({ ...prev, logo: url }))}
                      folder="parent-company"
                      placeholder="https://... or upload logo image"
                    />
                  </div>

                  {/* Image Upload */}
                  <div>
                    <ImageUploadField
                      label="Parent Company Image"
                      value={data.image}
                      onChange={(url) => setData((prev) => ({ ...prev, image: url }))}
                      folder="parent-company"
                      placeholder="https://... or upload company image"
                    />
                  </div>

                  {/* Short Description */}
                  <div>
                    <label className="text-xs font-semibold text-white/80 flex items-center gap-1.5 mb-2">
                      <FileText className="w-3.5 h-3.5 text-[#F68E2D]" />
                      {activeLangTab === 'ar'
                        ? '🇮🇶 Short Description (العربية)'
                        : '🇬🇧 Short Description (English)'}
                    </label>
                    <textarea
                      rows={4}
                      dir={activeLangTab === 'ar' ? 'rtl' : 'ltr'}
                      value={data.shortDescription[activeLangTab] || ''}
                      onChange={(e) =>
                        setData((prev) => ({
                          ...prev,
                          shortDescription: {
                            ...prev.shortDescription,
                            [activeLangTab]: e.target.value,
                          },
                        }))
                      }
                      placeholder={
                        activeLangTab === 'ar'
                          ? 'نبذة مختصرة عن الشركة الأم...'
                          : 'Enter a concise short description of the parent company...'
                      }
                      className="w-full rounded-xl bg-[#0D0B1F] border border-white/10 px-4 py-3 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-[#F68E2D] transition-colors resize-none"
                    />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Right Sidebar: Live Summary + API Endpoints */}
            <div className="space-y-6">
              <Card className="bg-[#14112E] border-white/10 text-white shadow-xl">
                <CardHeader className="border-b border-white/5 pb-4">
                  <CardTitle className="text-sm font-bold text-white flex items-center gap-2">
                    <ImageIcon className="w-4 h-4 text-[#F68E2D]" />
                    Summary Preview ({activeLangTab.toUpperCase()})
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6 space-y-4">
                  <div
                    dir={activeLangTab === 'ar' ? 'rtl' : 'ltr'}
                    className="rounded-xl bg-[#0D0B1F] border border-white/10 p-5 space-y-4"
                  >
                    <div className="flex items-center gap-3">
                      {data.logo ? (
                        <img
                          src={resolveMediaUrl(data.logo)}
                          alt={data.websiteName[activeLangTab] || 'Parent Company Logo'}
                          className="h-12 w-12 rounded-xl object-contain bg-white/5 border border-white/10 p-1.5 shrink-0"
                        />
                      ) : (
                        <div className="h-12 w-12 rounded-xl bg-[#F68E2D]/15 border border-[#F68E2D]/30 flex items-center justify-center text-[#F68E2D] shrink-0">
                          <Building2 className="w-6 h-6" />
                        </div>
                      )}
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-white truncate">
                          {data.websiteName[activeLangTab] || 'Website Name'}
                        </p>
                        <span className="inline-block mt-0.5 text-[10px] font-semibold px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                          {data.isActive !== false ? 'Active' : 'Hidden'}
                        </span>
                      </div>
                    </div>

                    <p className="text-xs text-white/70 leading-relaxed">
                      {data.shortDescription[activeLangTab] || 'No short description added yet.'}
                    </p>

                    {data.image && (
                      <div className="rounded-xl overflow-hidden border border-white/10 bg-black/30 h-36">
                        <img
                          src={resolveMediaUrl(data.image)}
                          alt={data.websiteName[activeLangTab] || 'Parent Company'}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        )}

        {/* Live Preview Modal */}
        {showPreviewModal && (
          <div className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-[#14112E] border border-white/10 rounded-2xl w-full max-w-xl shadow-2xl overflow-hidden">
              <div className="p-4 border-b border-white/10 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="text-sm font-bold text-white">Parent Company Live Preview</span>
                  <div className="flex items-center bg-white/5 rounded-lg p-0.5 border border-white/10">
                    <button
                      type="button"
                      onClick={() => setPreviewLang('en')}
                      className={`px-2.5 py-1 rounded text-[11px] font-bold cursor-pointer ${previewLang === 'en' ? 'bg-[#F68E2D] text-white' : 'text-white/60'
                        }`}
                    >
                      EN
                    </button>
                    <button
                      type="button"
                      onClick={() => setPreviewLang('ar')}
                      className={`px-2.5 py-1 rounded text-[11px] font-bold cursor-pointer ${previewLang === 'ar' ? 'bg-[#F68E2D] text-white' : 'text-white/60'
                        }`}
                    >
                      AR
                    </button>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setShowPreviewModal(false)}
                  className="p-1.5 rounded-lg text-white/60 hover:text-white hover:bg-white/10 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div
                dir={previewLang === 'ar' ? 'rtl' : 'ltr'}
                className="p-8 bg-gradient-to-br from-[#0F0D24] to-[#171336] text-center space-y-5"
              >
                {data.logo ? (
                  <img
                    src={resolveMediaUrl(data.logo)}
                    alt={data.websiteName[previewLang] || 'Parent Company Logo'}
                    className="h-20 max-w-[200px] mx-auto object-contain rounded-xl bg-white/5 p-2 border border-white/10"
                  />
                ) : (
                  <div className="h-20 w-20 mx-auto rounded-2xl bg-[#F68E2D]/15 border border-[#F68E2D]/30 flex items-center justify-center text-[#F68E2D]">
                    <Building2 className="w-9 h-9" />
                  </div>
                )}

                <h2 className="text-2xl font-bold text-white">
                  {data.websiteName[previewLang] || 'Parent Company Name'}
                </h2>
                <p className="text-sm text-white/75 leading-relaxed max-w-md mx-auto">
                  {data.shortDescription[previewLang] || 'Short description will appear here.'}
                </p>

                {data.image && (
                  <div className="rounded-xl overflow-hidden border border-white/10 bg-black/30 max-w-md mx-auto h-44">
                    <img
                      src={resolveMediaUrl(data.image)}
                      alt={data.websiteName[previewLang] || 'Parent Company'}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};
