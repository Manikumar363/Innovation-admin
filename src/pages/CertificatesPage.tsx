import React, { useState, useEffect, useCallback } from 'react';
import { toast } from 'react-toastify';
import {
  Award,
  Plus,
  Edit3,
  Trash2,
  Save,
  Eye,
  RefreshCw,
  FileText,
  Image as ImageIcon,
  Calendar,
  Building2,
  Hash,
  ExternalLink,
  X,
  ArrowUp,
  ArrowDown,
  Monitor,
  Smartphone,
  Search,
} from 'lucide-react';
import { DashboardLayout } from '../components/ui/dashboard-layout';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { ImageUploadField } from '../components/ui/ImageUploadField';
import { PdfUploadField } from '../components/ui/PdfUploadField';
import { resolveMediaUrl } from '../lib/mediaUrl';
import { uploadService } from '../services/uploadService';
import {
  cmsService,
  type CmsCertificatesData,
  type CertificateItem,
  initialCmsCertificatesData,
} from '../services/cmsService';

const createEmptyCertificateForm = (): Omit<CertificateItem, 'id'> => ({
  certificate: { en: '', ar: '' },
  holder: { en: '', ar: '' },
  number: '',
  scope: { en: '', ar: '' },
  issued: { en: '', ar: '' },
  expires: { en: '', ar: '' },
  imageUrl: '',
  pdfUrl: '',
  isActive: true,
});

const toBilingualField = (val: unknown): { en: string; ar: string } => {
  if (typeof val === 'string') {
    return { en: val, ar: '' };
  }
  if (val && typeof val === 'object') {
    const obj = val as Record<string, unknown>;
    return {
      en: typeof obj.en === 'string' ? obj.en : '',
      ar: typeof obj.ar === 'string' ? obj.ar : '',
    };
  }
  return { en: '', ar: '' };
};

const ensureDefaults = (res?: Partial<CmsCertificatesData>): CmsCertificatesData => ({
  ...initialCmsCertificatesData,
  tagline: { ...initialCmsCertificatesData.tagline, ...(res?.tagline || {}) },
  title: { ...initialCmsCertificatesData.title, ...(res?.title || {}) },
  description: { ...initialCmsCertificatesData.description, ...(res?.description || {}) },
  certificates: Array.isArray(res?.certificates)
    ? res.certificates.map((c, idx) => ({
      id: c.id || `cert-${idx + 1}`,
      certificate: toBilingualField(c.certificate),
      holder: toBilingualField(c.holder),
      number: c.number || '',
      scope: toBilingualField(c.scope),
      issued: toBilingualField(c.issued),
      expires: toBilingualField(c.expires),
      imageUrl: c.imageUrl || '',
      pdfUrl: c.pdfUrl || '',
      order: c.order ?? idx + 1,
      isActive: c.isActive !== false,
    }))
    : initialCmsCertificatesData.certificates,
  isActive: res?.isActive !== false,
});

export const CertificatesPage: React.FC = () => {
  const [data, setData] = useState<CmsCertificatesData>(initialCmsCertificatesData);
  const [loading, setLoading] = useState<boolean>(true);
  const [savingHeader, setSavingHeader] = useState<boolean>(false);
  const [savingItem, setSavingItem] = useState<boolean>(false);
  const [activeLangTab, setActiveLangTab] = useState<'en' | 'ar'>('en');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Add / Edit Certificate Modal
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [modalLangTab, setModalLangTab] = useState<'en' | 'ar'>('en');
  const [formState, setFormState] = useState<Omit<CertificateItem, 'id'>>(
    createEmptyCertificateForm()
  );

  // Preview Modal
  const [isPreviewOpen, setIsPreviewOpen] = useState<boolean>(false);
  const [previewLang, setPreviewLang] = useState<'en' | 'ar'>('en');
  const [previewDevice, setPreviewDevice] = useState<'desktop' | 'mobile'>('desktop');

  const loadData = useCallback(async () => {
    try {
      setLoading(true);
      const res = await cmsService.getCertificates();
      setData(ensureDefaults(res));
    } catch (err: any) {
      console.error('Failed to load certificates:', err);
      toast.error('Failed to load certificates from server. Showing cached/default data.');
      setData(initialCmsCertificatesData);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    document.title = 'Certificates | Mobtaker Group Admin';
    let isMounted = true;
    (async () => {
      try {
        const res = await cmsService.getCertificates();
        if (isMounted) {
          setData(ensureDefaults(res));
        }
      } catch (err: any) {
        console.error('Failed to load certificates:', err);
        if (isMounted) {
          toast.error('Failed to load certificates from server. Showing cached/default data.');
          setData(initialCmsCertificatesData);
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

  const handleSaveSection = async () => {
    try {
      setSavingHeader(true);
      const res = await cmsService.updateCertificates(data);
      if (res.data) {
        setData(ensureDefaults(res.data));
      }
      toast.success(res.message || 'Certificates section updated successfully!');
    } catch (err: any) {
      console.error('Failed to save certificates section:', err);
      toast.error(err.message || 'Failed to save certificates section');
    } finally {
      setSavingHeader(false);
    }
  };

  const handleOpenAddModal = () => {
    setEditingId(null);
    setModalLangTab(activeLangTab);
    setFormState({
      ...createEmptyCertificateForm(),
      order: (data.certificates?.length || 0) + 1,
    });
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (cert: CertificateItem) => {
    setEditingId(cert.id);
    setModalLangTab(activeLangTab);
    setFormState({
      certificate: toBilingualField(cert.certificate),
      holder: toBilingualField(cert.holder),
      number: cert.number,
      scope: toBilingualField(cert.scope),
      issued: toBilingualField(cert.issued),
      expires: toBilingualField(cert.expires),
      imageUrl: cert.imageUrl,
      pdfUrl: cert.pdfUrl,
      order: cert.order,
      isActive: cert.isActive !== false,
    });
    setIsModalOpen(true);
  };

  const handleSubmitCertificate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.certificate.en.trim() && !formState.certificate.ar.trim()) {
      toast.error('Please enter the Certificate name.');
      return;
    }
    if (!formState.holder.en.trim() && !formState.holder.ar.trim()) {
      toast.error('Please enter the Certificate Holder.');
      return;
    }
    if (!formState.number.trim()) {
      toast.error('Please enter the Certificate Number.');
      return;
    }

    try {
      setSavingItem(true);
      if (editingId) {
        const res = await cmsService.updateCertificateItem(editingId, formState);
        if (res.data) {
          setData(ensureDefaults(res.data));
        } else {
          await loadData();
        }
        toast.success(res.message || 'Certificate updated successfully!');
      } else {
        const res = await cmsService.addCertificateItem(formState);
        if (res.data) {
          setData(ensureDefaults(res.data));
        } else {
          await loadData();
        }
        toast.success(res.message || 'Certificate added successfully!');
      }
      setIsModalOpen(false);
    } catch (err: any) {
      console.error('Save certificate error:', err);
      toast.error(err.message || 'Failed to save certificate');
    } finally {
      setSavingItem(false);
    }
  };

  const handleDeleteCertificate = async (cert: CertificateItem) => {
    const label = cert.certificate.en || cert.number || 'this certificate';
    if (!window.confirm(`Are you sure you want to delete "${label}"?`)) {
      return;
    }
    try {
      const res = await cmsService.deleteCertificateItem(cert.id);
      if (cert.imageUrl) {
        uploadService.deleteFile(cert.imageUrl).catch(() => {});
      }
      if (cert.pdfUrl) {
        uploadService.deleteFile(cert.pdfUrl).catch(() => {});
      }
      if (res.data) {
        setData(ensureDefaults(res.data));
      } else {
        setData((prev) => ({
          ...prev,
          certificates: prev.certificates.filter((c) => c.id !== cert.id),
        }));
      }
      toast.success(res.message || 'Certificate deleted successfully!');
    } catch (err: any) {
      console.error('Delete certificate error:', err);
      toast.error(err.message || 'Failed to delete certificate');
    }
  };

  const handleMoveCertificate = async (index: number, dir: -1 | 1) => {
    const list = [...(data.certificates || [])];
    const target = index + dir;
    if (target < 0 || target >= list.length) return;
    [list[index], list[target]] = [list[target], list[index]];
    const reordered = list.map((c, idx) => ({ ...c, order: idx + 1 }));
    const nextData = { ...data, certificates: reordered };
    setData(nextData);
    try {
      await cmsService.updateCertificates(nextData);
      toast.success('Certificate order updated');
    } catch {
      // handled gracefully by cache
    }
  };

  const filteredCertificates = (data.certificates || []).filter((c) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      c.certificate.en.toLowerCase().includes(q) ||
      c.certificate.ar.includes(searchQuery) ||
      c.holder.en.toLowerCase().includes(q) ||
      c.holder.ar.includes(searchQuery) ||
      c.number.toLowerCase().includes(q) ||
      c.scope.en.toLowerCase().includes(q)
    );
  });

  if (loading) {
    return (
      <DashboardLayout>
        <div className="flex flex-col items-center justify-center min-h-[60vh] gap-3">
          <RefreshCw className="w-8 h-8 animate-spin text-[#F68E2D]" />
          <p className="text-xs text-white/50">Loading certificates...</p>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="space-y-6 pb-12">
        {/* Page Header */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-white/10">
          <div className="flex items-start gap-3">
            <div className="w-11 h-11 rounded-xl bg-[#F68E2D]/15 border border-[#F68E2D]/30 flex items-center justify-center text-[#F68E2D] shrink-0">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight flex items-center gap-2">
                Certificates &amp; Accreditations
                <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-[#F68E2D]/20 text-[#F68E2D] border border-[#F68E2D]/30">
                  {data.certificates.length}
                </span>
              </h1>
              <p className="text-xs text-white/60 mt-0.5">
                Manage official ISO certifications, scope details, validity dates, images, and PDF documents.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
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

            <Button
              type="button"
              variant="outline"
              onClick={() => setIsPreviewOpen(true)}
              className="border-white/15 bg-white/5 hover:bg-white/10 text-white text-xs px-3.5 py-2 rounded-lg flex items-center gap-1.5 cursor-pointer"
            >
              <Eye className="w-3.5 h-3.5 text-[#F68E2D]" />
              Preview
            </Button>

            <Button
              type="button"
              onClick={handleOpenAddModal}
              className="bg-[#F68E2D] hover:bg-[#e28124] text-white font-semibold text-xs px-4 py-2 rounded-lg flex items-center gap-1.5 shadow-lg shadow-[#F68E2D]/20 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              Add Certificate
            </Button>
          </div>
        </div>

        {/* Section Header Settings */}
        <Card className="bg-[#0b1028] border border-white/10 shadow-xl overflow-hidden">
          <CardHeader className="bg-white/5 border-b border-white/10 px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <CardTitle className="text-sm font-bold text-white uppercase tracking-wider">
                Section Header &amp; Introduction ({activeLangTab === 'en' ? 'English' : 'Arabic'})
              </CardTitle>
              <p className="text-xs text-white/50 mt-0.5">
                Configure the public heading and description shown above the certificates list.
              </p>
            </div>
            <Button
              type="button"
              onClick={handleSaveSection}
              disabled={savingHeader}
              className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs px-4 py-2 rounded-lg flex items-center gap-1.5 cursor-pointer self-start sm:self-auto"
            >
              {savingHeader ? (
                <>
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" /> Saving...
                </>
              ) : (
                <>
                  <Save className="w-3.5 h-3.5" /> Save Section Settings
                </>
              )}
            </Button>
          </CardHeader>

          <CardContent className="p-6 grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-[11px] font-semibold text-white/70 uppercase tracking-wider mb-1.5">
                Tagline
              </label>
              <input
                type="text"
                dir={activeLangTab === 'ar' ? 'rtl' : 'ltr'}
                value={data.tagline?.[activeLangTab] || ''}
                onChange={(e) =>
                  setData((prev) => ({
                    ...prev,
                    tagline: { ...prev.tagline, [activeLangTab]: e.target.value },
                  }))
                }
                placeholder={activeLangTab === 'ar' ? 'الاعتمادات والشهادات' : 'ACCREDITATIONS & CERTIFICATIONS'}
                className={`w-full px-3 py-2 text-xs rounded-lg bg-white/5 border border-white/10 text-white focus:outline-none focus:border-[#F68E2D] ${activeLangTab === 'ar' ? 'text-right' : ''
                  }`}
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-white/70 uppercase tracking-wider mb-1.5">
                Section Title
              </label>
              <input
                type="text"
                dir={activeLangTab === 'ar' ? 'rtl' : 'ltr'}
                value={data.title?.[activeLangTab] || ''}
                onChange={(e) =>
                  setData((prev) => ({
                    ...prev,
                    title: { ...prev.title, [activeLangTab]: e.target.value },
                  }))
                }
                placeholder={activeLangTab === 'ar' ? 'شهاداتنا' : 'Our Certificates'}
                className={`w-full px-3 py-2 text-xs rounded-lg bg-white/5 border border-white/10 text-white focus:outline-none focus:border-[#F68E2D] ${activeLangTab === 'ar' ? 'text-right' : ''
                  }`}
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-white/70 uppercase tracking-wider mb-1.5">
                Description
              </label>
              <input
                type="text"
                dir={activeLangTab === 'ar' ? 'rtl' : 'ltr'}
                value={data.description?.[activeLangTab] || ''}
                onChange={(e) =>
                  setData((prev) => ({
                    ...prev,
                    description: { ...prev.description, [activeLangTab]: e.target.value },
                  }))
                }
                placeholder={
                  activeLangTab === 'ar'
                    ? 'شهادات إدارة الجودة الدولية...'
                    : 'International quality management certifications...'
                }
                className={`w-full px-3 py-2 text-xs rounded-lg bg-white/5 border border-white/10 text-white focus:outline-none focus:border-[#F68E2D] ${activeLangTab === 'ar' ? 'text-right' : ''
                  }`}
              />
            </div>
          </CardContent>
        </Card>

        {/* Search + Certificates List */}
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <h2 className="text-sm font-bold text-white uppercase tracking-wider">
              Registered Certificates ({filteredCertificates.length})
            </h2>
            <div className="relative w-full sm:w-72">
              <Search className="w-4 h-4 text-white/40 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search certificate, holder, number..."
                className="w-full pl-9 pr-3 py-2 rounded-lg bg-[#0b1028] border border-white/10 text-xs text-white placeholder-white/40 focus:outline-none focus:border-[#F68E2D]"
              />
            </div>
          </div>

          {filteredCertificates.length === 0 ? (
            <div className="p-10 rounded-2xl bg-[#0b1028] border border-white/10 text-center space-y-3">
              <Award className="w-10 h-10 text-white/25 mx-auto" />
              <p className="text-sm text-white/70 font-medium">No certificates found.</p>
              <Button
                type="button"
                onClick={handleOpenAddModal}
                className="bg-[#F68E2D] hover:bg-[#e28124] text-white text-xs px-4 py-2 rounded-lg inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-4 h-4" /> Add Certificate
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4">
              {filteredCertificates.map((cert, idx) => (
                <Card
                  key={cert.id || idx}
                  className="bg-[#0b1028] border border-white/10 hover:border-[#F68E2D]/40 transition-all shadow-xl overflow-hidden"
                >
                  <CardContent className="p-5 sm:p-6">
                    <div className="flex flex-col lg:flex-row gap-5 items-start">
                      {/* Certificate Image Thumbnail */}
                      <div className="w-full lg:w-44 h-44 rounded-xl bg-black/40 border border-white/10 overflow-hidden flex items-center justify-center shrink-0">
                        {cert.imageUrl ? (
                          <img
                            src={resolveMediaUrl(cert.imageUrl)}
                            alt={cert.certificate?.[activeLangTab] || cert.certificate?.en || 'Certificate'}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="flex flex-col items-center gap-2 text-white/30">
                            <ImageIcon className="w-8 h-8" />
                            <span className="text-[10px] uppercase tracking-wider">No Image</span>
                          </div>
                        )}
                      </div>

                      {/* Certificate Metadata */}
                      <div
                        className="flex-1 min-w-0 space-y-3 w-full"
                        dir={activeLangTab === 'ar' ? 'rtl' : 'ltr'}
                      >
                        <div className="flex flex-wrap items-start justify-between gap-3">
                          <div className="space-y-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#F68E2D]/20 text-[#F68E2D] border border-[#F68E2D]/30 inline-flex items-center gap-1">
                                <Hash className="w-3 h-3" /> {cert.number || 'N/A'}
                              </span>
                              <span
                                className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${cert.isActive !== false
                                  ? 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30'
                                  : 'bg-white/10 text-white/50 border-white/15'
                                  }`}
                              >
                                {cert.isActive !== false ? 'Active' : 'Hidden'}
                              </span>
                            </div>
                            <h3 className="text-base sm:text-lg font-bold text-white">
                              {cert.certificate?.[activeLangTab] || cert.certificate?.en}
                            </h3>
                            <p className="text-xs text-white/70 flex items-center gap-1.5">
                              <Building2 className="w-3.5 h-3.5 text-[#F68E2D] shrink-0" />
                              <span className="font-medium">
                                {cert.holder?.[activeLangTab] || cert.holder?.en}
                              </span>
                            </p>
                          </div>

                          {/* Card Actions */}
                          <div className="flex items-center gap-1.5 shrink-0" dir="ltr">
                            <button
                              type="button"
                              disabled={idx === 0}
                              onClick={() => handleMoveCertificate(idx, -1)}
                              className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-white/60 hover:text-white disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed"
                              title="Move up"
                            >
                              <ArrowUp className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              disabled={idx === filteredCertificates.length - 1}
                              onClick={() => handleMoveCertificate(idx, 1)}
                              className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-white/60 hover:text-white disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed"
                              title="Move down"
                            >
                              <ArrowDown className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleOpenEditModal(cert)}
                              className="px-3 py-1.5 rounded-lg bg-sky-500/15 hover:bg-sky-500/25 text-sky-300 border border-sky-500/30 text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
                            >
                              <Edit3 className="w-3.5 h-3.5" /> Edit
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteCertificate(cert)}
                              className="p-2 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 cursor-pointer"
                              title="Delete certificate"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>

                        {/* Scope */}
                        <div className="p-3 rounded-xl bg-white/[0.03] border border-white/10">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-white/45 block mb-1">
                            Scope
                          </span>
                          <p className="text-xs text-white/80 leading-relaxed">
                            {cert.scope?.[activeLangTab] || cert.scope?.en || '—'}
                          </p>
                        </div>

                        {/* Validity Dates & PDF Attachment */}
                        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                          <div className="flex flex-wrap items-center gap-4 text-xs text-white/70">
                            <span className="inline-flex items-center gap-1.5">
                              <Calendar className="w-3.5 h-3.5 text-emerald-400" />
                              <strong className="text-white/50">
                                {activeLangTab === 'ar' ? 'تاريخ الإصدار:' : 'Issued:'}
                              </strong>{' '}
                              {cert.issued?.[activeLangTab] || cert.issued?.en || '—'}
                            </span>
                            <span className="inline-flex items-center gap-1.5">
                              <Calendar className="w-3.5 h-3.5 text-[#F68E2D]" />
                              <strong className="text-white/50">
                                {activeLangTab === 'ar' ? 'تاريخ الانتهاء:' : 'Expires:'}
                              </strong>{' '}
                              {cert.expires?.[activeLangTab] || cert.expires?.en || '—'}
                            </span>
                          </div>

                          {cert.pdfUrl ? (
                            <a
                              href={resolveMediaUrl(cert.pdfUrl)}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-500/15 hover:bg-red-500/25 text-red-300 border border-red-500/30 text-xs font-semibold transition-colors"
                            >
                              <FileText className="w-3.5 h-3.5" />
                              View Certificate PDF
                              <ExternalLink className="w-3 h-3" />
                            </a>
                          ) : (
                            <span className="text-[11px] text-white/40 italic">No PDF uploaded</span>
                          )}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* ADD / EDIT CERTIFICATE MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-[#0b1028] border border-white/15 rounded-2xl w-full max-w-3xl max-h-[92vh] overflow-y-auto shadow-2xl">
            <div className="sticky top-0 z-10 bg-[#0b1028]/95 backdrop-blur border-b border-white/10 px-6 py-4 flex items-center justify-between gap-4">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-lg bg-[#F68E2D]/20 text-[#F68E2D] border border-[#F68E2D]/30 flex items-center justify-center">
                  <Award className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="text-base font-bold text-white">
                    {editingId ? 'Edit Certificate' : 'Add Certificate'}
                  </h2>
                  <p className="text-[11px] text-white/50">
                    Enter certificate details, scope, dates, image, and PDF file.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <div className="bg-white/5 border border-white/10 rounded-lg p-0.5 flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => setModalLangTab('en')}
                    className={`px-2.5 py-1 rounded text-[11px] font-semibold cursor-pointer ${modalLangTab === 'en'
                      ? 'bg-[#F68E2D] text-white'
                      : 'text-white/60 hover:text-white'
                      }`}
                  >
                    🇬🇧 EN
                  </button>
                  <button
                    type="button"
                    onClick={() => setModalLangTab('ar')}
                    className={`px-2.5 py-1 rounded text-[11px] font-semibold cursor-pointer ${modalLangTab === 'ar'
                      ? 'bg-[#F68E2D] text-white'
                      : 'text-white/60 hover:text-white'
                      }`}
                  >
                    🇸🇦 AR
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="p-1.5 rounded-lg text-white/50 hover:text-white hover:bg-white/10 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <form onSubmit={handleSubmitCertificate} className="p-6 space-y-5">
              {/* Certificate & Holder */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-semibold text-white/75 uppercase tracking-wider mb-1.5">
                    Certificate * ({modalLangTab === 'en' ? 'English' : 'Arabic'})
                  </label>
                  <input
                    type="text"
                    dir={modalLangTab === 'ar' ? 'rtl' : 'ltr'}
                    value={formState.certificate[modalLangTab]}
                    onChange={(e) =>
                      setFormState((prev) => ({
                        ...prev,
                        certificate: { ...prev.certificate, [modalLangTab]: e.target.value },
                      }))
                    }
                    placeholder={
                      modalLangTab === 'ar'
                        ? 'شهادة ISO 9001:2015 لأنظمة إدارة الجودة'
                        : 'ISO 9001:2015 Quality Management Systems'
                    }
                    className={`w-full px-3.5 py-2.5 text-xs rounded-lg bg-white/5 border border-white/10 text-white placeholder-white/30 focus:outline-none focus:border-[#F68E2D] ${modalLangTab === 'ar' ? 'text-right' : ''
                      }`}
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-white/75 uppercase tracking-wider mb-1.5">
                    Holder * ({modalLangTab === 'en' ? 'English' : 'Arabic'})
                  </label>
                  <input
                    type="text"
                    dir={modalLangTab === 'ar' ? 'rtl' : 'ltr'}
                    value={formState.holder[modalLangTab]}
                    onChange={(e) =>
                      setFormState((prev) => ({
                        ...prev,
                        holder: { ...prev.holder, [modalLangTab]: e.target.value },
                      }))
                    }
                    placeholder={
                      modalLangTab === 'ar'
                        ? 'شركة مبتكر المشاريع المحدودة'
                        : 'Projects Innovator Company Ltd.'
                    }
                    className={`w-full px-3.5 py-2.5 text-xs rounded-lg bg-white/5 border border-white/10 text-white placeholder-white/30 focus:outline-none focus:border-[#F68E2D] ${modalLangTab === 'ar' ? 'text-right' : ''
                      }`}
                  />
                </div>
              </div>

              {/* Number, Issued, Expires */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-[11px] font-semibold text-white/75 uppercase tracking-wider mb-1.5">
                    Number *
                  </label>
                  <input
                    type="text"
                    value={formState.number}
                    onChange={(e) =>
                      setFormState((prev) => ({ ...prev, number: e.target.value }))
                    }
                    placeholder="QMS 4232-25"
                    className="w-full px-3.5 py-2.5 text-xs rounded-lg bg-white/5 border border-white/10 text-white placeholder-white/30 focus:outline-none focus:border-[#F68E2D]"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-white/75 uppercase tracking-wider mb-1.5">
                    Issued ({modalLangTab === 'en' ? 'English' : 'Arabic'})
                  </label>
                  <input
                    type="text"
                    dir={modalLangTab === 'ar' ? 'rtl' : 'ltr'}
                    value={formState.issued[modalLangTab]}
                    onChange={(e) =>
                      setFormState((prev) => ({
                        ...prev,
                        issued: { ...prev.issued, [modalLangTab]: e.target.value },
                      }))
                    }
                    placeholder={modalLangTab === 'ar' ? '7 ديسمبر 2025' : '7 Dec 2025'}
                    className={`w-full px-3.5 py-2.5 text-xs rounded-lg bg-white/5 border border-white/10 text-white placeholder-white/30 focus:outline-none focus:border-[#F68E2D] ${
                      modalLangTab === 'ar' ? 'text-right' : ''
                    }`}
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-white/75 uppercase tracking-wider mb-1.5">
                    Expires ({modalLangTab === 'en' ? 'English' : 'Arabic'})
                  </label>
                  <input
                    type="text"
                    dir={modalLangTab === 'ar' ? 'rtl' : 'ltr'}
                    value={formState.expires[modalLangTab]}
                    onChange={(e) =>
                      setFormState((prev) => ({
                        ...prev,
                        expires: { ...prev.expires, [modalLangTab]: e.target.value },
                      }))
                    }
                    placeholder={modalLangTab === 'ar' ? '6 ديسمبر 2028' : '6 Dec 2028'}
                    className={`w-full px-3.5 py-2.5 text-xs rounded-lg bg-white/5 border border-white/10 text-white placeholder-white/30 focus:outline-none focus:border-[#F68E2D] ${
                      modalLangTab === 'ar' ? 'text-right' : ''
                    }`}
                  />
                </div>
              </div>

              {/* Scope */}
              <div>
                <label className="block text-[11px] font-semibold text-white/75 uppercase tracking-wider mb-1.5">
                  Scope ({modalLangTab === 'en' ? 'English' : 'Arabic'})
                </label>
                <textarea
                  rows={4}
                  dir={modalLangTab === 'ar' ? 'rtl' : 'ltr'}
                  value={formState.scope[modalLangTab]}
                  onChange={(e) =>
                    setFormState((prev) => ({
                      ...prev,
                      scope: { ...prev.scope, [modalLangTab]: e.target.value },
                    }))
                  }
                  placeholder={
                    modalLangTab === 'ar'
                      ? 'التجارة العامة؛ تجارة الأجهزة والمستلزمات الطبية...'
                      : 'General trade; trade in medical and laboratory equipment and supplies; commercial agencies; industrial, agricultural and real estate investments; general contracting; hospital management and administrative services (IAF Code 35)'
                  }
                  className={`w-full px-3.5 py-2.5 text-xs rounded-lg bg-white/5 border border-white/10 text-white placeholder-white/30 focus:outline-none focus:border-[#F68E2D] resize-y ${modalLangTab === 'ar' ? 'text-right' : ''
                    }`}
                />
              </div>

              {/* Image Upload Field */}
              <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10 space-y-3">
                <ImageUploadField
                  label="Certificate Image"
                  folder="certificates/images"
                  value={formState.imageUrl}
                  onChange={(url) => setFormState((prev) => ({ ...prev, imageUrl: url }))}
                  placeholder="https://... or upload certificate image"
                  helperText="Upload a preview image or scan of the certificate (JPG, PNG, WebP, max 10MB)."
                />
                {formState.imageUrl && (
                  <div className="h-32 w-48 rounded-lg overflow-hidden border border-white/10 bg-black/40">
                    <img
                      src={resolveMediaUrl(formState.imageUrl)}
                      alt="Certificate preview"
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
              </div>

              {/* PDF Upload Field */}
              <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10">
                <PdfUploadField
                  label="Certificate PDF Document"
                  folder="certificates/pdfs"
                  value={formState.pdfUrl}
                  onChange={(url) => setFormState((prev) => ({ ...prev, pdfUrl: url }))}
                  helperText="Upload the official certificate PDF file (.pdf, max 80MB)."
                />
              </div>

              {/* Status Toggle & Actions */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-3 border-t border-white/10">
                <label className="inline-flex items-center gap-2 text-xs text-white/80 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={formState.isActive !== false}
                    onChange={(e) =>
                      setFormState((prev) => ({ ...prev, isActive: e.target.checked }))
                    }
                    className="rounded border-white/20 bg-white/5 text-[#F68E2D] focus:ring-[#F68E2D]"
                  />
                  <span>Active (visible in public GET API &amp; website)</span>
                </label>

                <div className="flex items-center justify-end gap-2.5">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setIsModalOpen(false)}
                    className="border-white/15 text-white hover:bg-white/10 text-xs px-4 py-2 rounded-lg cursor-pointer"
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    disabled={savingItem}
                    className="bg-[#F68E2D] hover:bg-[#e28124] text-white font-semibold text-xs px-5 py-2 rounded-lg flex items-center gap-1.5 cursor-pointer"
                  >
                    {savingItem ? (
                      <>
                        <RefreshCw className="w-3.5 h-3.5 animate-spin" /> Saving...
                      </>
                    ) : (
                      <>
                        <Save className="w-3.5 h-3.5" />{' '}
                        {editingId ? 'Update Certificate' : 'Save Certificate'}
                      </>
                    )}
                  </Button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* PREVIEW MODAL */}
      {isPreviewOpen && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex flex-col">
          <div className="bg-[#0b1028] border-b border-white/10 px-6 py-3.5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <Eye className="w-4 h-4 text-[#F68E2D]" />
              <span className="text-sm font-bold text-white">Certificates Section Preview</span>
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
              className={`w-full transition-all ${previewDevice === 'mobile' ? 'max-w-md' : 'max-w-5xl'
                } space-y-8`}
              dir={previewLang === 'ar' ? 'rtl' : 'ltr'}
            >
              <div className="text-center max-w-2xl mx-auto space-y-2">
                <span className="text-xs font-bold uppercase tracking-widest text-[#F68E2D]">
                  {data.tagline?.[previewLang]}
                </span>
                <h2 className="text-3xl font-extrabold text-white">{data.title?.[previewLang]}</h2>
                <p className="text-sm text-white/65">{data.description?.[previewLang]}</p>
              </div>

              <div className="grid grid-cols-1 gap-6">
                {data.certificates
                  .filter((c) => c.isActive !== false)
                  .map((cert) => (
                    <div
                      key={cert.id}
                      className="p-6 rounded-2xl bg-[#0b1028] border border-white/10 grid grid-cols-1 md:grid-cols-4 gap-6 items-start"
                    >
                      <div className="h-44 rounded-xl bg-black/40 border border-white/10 overflow-hidden flex items-center justify-center">
                        {cert.imageUrl ? (
                          <img
                            src={resolveMediaUrl(cert.imageUrl)}
                            alt={cert.certificate?.[previewLang] || cert.certificate?.en}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <Award className="w-12 h-12 text-[#F68E2D]/50" />
                        )}
                      </div>

                      <div className="md:col-span-3 space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#F68E2D]/20 text-[#F68E2D] border border-[#F68E2D]/30">
                            {cert.number}
                          </span>
                          <div className="flex items-center gap-3 text-xs text-white/60">
                            <span>
                              {previewLang === 'ar' ? 'تاريخ الإصدار:' : 'Issued:'}{' '}
                              {cert.issued?.[previewLang] || cert.issued?.en || '—'}
                            </span>
                            <span>•</span>
                            <span>
                              {previewLang === 'ar' ? 'تاريخ الانتهاء:' : 'Expires:'}{' '}
                              {cert.expires?.[previewLang] || cert.expires?.en || '—'}
                            </span>
                          </div>
                        </div>

                        <h3 className="text-xl font-bold text-white">
                          {cert.certificate?.[previewLang] || cert.certificate?.en}
                        </h3>
                        <p className="text-xs font-semibold text-white/75">
                          {cert.holder?.[previewLang] || cert.holder?.en}
                        </p>
                        <p className="text-xs text-white/65 leading-relaxed">
                          {cert.scope?.[previewLang] || cert.scope?.en}
                        </p>

                        {cert.pdfUrl && (
                          <a
                            href={cert.pdfUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#F68E2D] text-white text-xs font-semibold"
                          >
                            <FileText className="w-3.5 h-3.5" />
                            {previewLang === 'ar' ? 'عرض الشهادة PDF' : 'View Certificate PDF'}
                          </a>
                        )}
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
};
